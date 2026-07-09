import Link from 'next/link';
import { notFound } from 'next/navigation';

import type { Metadata } from 'next';

import { auth } from '@/auth';
import { ebooks, getEbook } from '@/lib/data/content';
import { hasPurchased } from '@/lib/data/purchases';
import { purchaseAction } from '@/lib/actions/shop';
import { isStripeEnabled } from '@/lib/stripe';
import { Button } from '@/registry/new-york-v4/ui/button';

import { ArrowLeft, Check, Download, FileText, Lock } from 'lucide-react';

export const generateStaticParams = () => ebooks.map((e) => ({ slug: e.slug }));

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> => {
    const { slug } = await params;
    const book = getEbook(slug);
    if (!book) return { title: 'E-book not found' };

    return { title: book.title, description: book.subtitle };
};

const EbookDetailPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    const book = getEbook(slug);
    if (!book) notFound();

    const session = await auth();
    const owned = session?.user ? await hasPurchased(session.user.id, slug) : false;

    return (
        <div className='container-x py-12 md:py-16'>
            <Link
                href='/ebooks'
                className='inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground'>
                <ArrowLeft className='size-4' /> All e-books
            </Link>

            <div className='mt-8 grid gap-10 md:grid-cols-[1fr_1.2fr] lg:gap-16'>
                {/* Kapak */}
                <div className='mx-auto w-full max-w-xs md:mx-0'>
                    <div className={`relative aspect-[3/4] overflow-hidden border-2 border-foreground ${book.accent}`}>
                        <span className='absolute top-0 left-0 border-r-2 border-b-2 border-current px-2 py-1 mono-label'>
                            {book.tag}
                        </span>
                        <div className='flex h-full items-end p-5'>
                            <span className='font-display text-2xl font-black uppercase leading-none'>{book.title}</span>
                        </div>
                    </div>
                </div>

                {/* Detay */}
                <div>
                    <h1 className='text-3xl font-extrabold tracking-tight sm:text-4xl'>{book.title}</h1>
                    <p className='mt-2 text-lg text-muted-foreground'>{book.subtitle}</p>

                    <div className='mt-5 flex items-center gap-4 text-sm text-muted-foreground'>
                        <span className='inline-flex items-center gap-1.5'>
                            <FileText className='size-4' /> {book.pages} pages
                        </span>
                        <span className='inline-flex items-center gap-1.5'>
                            <Download className='size-4' /> Instant PDF download
                        </span>
                    </div>

                    <p className='mt-6 text-foreground/90'>{book.description}</p>

                    <ul className='mt-6 grid gap-3 sm:grid-cols-2'>
                        {book.highlights.map((h) => (
                            <li key={h} className='flex items-start gap-2.5 text-sm'>
                                <Check className='mt-0.5 size-4 shrink-0 text-brand' />
                                <span>{h}</span>
                            </li>
                        ))}
                    </ul>

                    {/* Satın al / İndir */}
                    <div className='mt-8 flex flex-wrap items-center gap-4 border-2 border-foreground bg-muted/40 p-5'>
                        <span className='font-display text-3xl font-black text-brand'>${book.price}</span>

                        {owned ? (
                            <Button asChild size='lg' className='bg-brand text-brand-foreground hover:bg-brand/90'>
                                <a href={`/api/download/${book.slug}`}>
                                    <Download className='size-4' /> Download now
                                </a>
                            </Button>
                        ) : (
                            <form action={purchaseAction}>
                                <input type='hidden' name='slug' value={book.slug} />
                                <Button
                                    type='submit'
                                    size='lg'
                                    className='bg-foreground text-background hover:bg-foreground/90'>
                                    <Lock className='size-4' /> Buy & download
                                </Button>
                            </form>
                        )}

                        <span className='text-xs text-muted-foreground'>
                            {owned
                                ? 'You own this e-book. It is also in your library.'
                                : isStripeEnabled
                                  ? 'Secure checkout with Stripe. Instant access after payment.'
                                  : 'Demo checkout enabled. Real card payment goes live once Stripe is connected.'}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EbookDetailPage;
