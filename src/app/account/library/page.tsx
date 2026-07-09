import Link from 'next/link';
import { redirect } from 'next/navigation';

import type { Metadata } from 'next';

import { auth } from '@/auth';
import { ebooks } from '@/lib/data/content';
import { getPurchasedSlugs } from '@/lib/data/purchases';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Card } from '@/registry/new-york-v4/ui/card';

import { ArrowLeft, BookOpen, CheckCircle2, Download } from 'lucide-react';

export const metadata: Metadata = { title: 'My library' };

const LibraryPage = async ({ searchParams }: { searchParams: Promise<{ purchased?: string }> }) => {
    const session = await auth();
    if (!session?.user) redirect('/login');

    const { purchased } = await searchParams;
    const ownedSlugs = await getPurchasedSlugs(session.user.id);
    const owned = ebooks.filter((b) => ownedSlugs.includes(b.slug));

    return (
        <div className='container-x py-12 md:py-16'>
            <Link
                href='/account'
                className='inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground'>
                <ArrowLeft className='size-4' /> Back to dashboard
            </Link>

            <h1 className='mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl'>My library</h1>
            <p className='mt-2 text-muted-foreground'>Every e-book you own. Download anytime, on any device.</p>

            {purchased && (
                <div className='mt-6 flex items-center gap-2 border-2 border-brand bg-brand-muted px-4 py-3 mono-label'>
                    <CheckCircle2 className='size-5 text-brand' />
                    Purchase complete. Your e-book is ready to download below.
                </div>
            )}

            {owned.length === 0 ? (
                <Card className='mt-10 flex flex-col items-center gap-4 p-12 text-center'>
                    <span className='flex size-14 items-center justify-center border-2 border-foreground bg-muted'>
                        <BookOpen className='size-7 text-muted-foreground' />
                    </span>
                    <div>
                        <p className='font-semibold'>Your library is empty</p>
                        <p className='mt-1 text-sm text-muted-foreground'>
                            Browse the store and grab your first e-book.
                        </p>
                    </div>
                    <Button asChild className='bg-brand text-brand-foreground hover:bg-brand/90'>
                        <Link href='/ebooks'>Browse e-books</Link>
                    </Button>
                </Card>
            ) : (
                <div className='mt-8 grid gap-5 sm:grid-cols-2'>
                    {owned.map((book) => (
                        <Card key={book.slug} className='flex items-center gap-4 p-4'>
                            <span className={`size-20 shrink-0 border-2 border-foreground ${book.accent}`} />
                            <div className='min-w-0 flex-1'>
                                <p className='font-bold'>{book.title}</p>
                                <p className='truncate text-sm text-muted-foreground'>{book.subtitle}</p>
                                <Button
                                    asChild
                                    size='sm'
                                    className='mt-3 bg-brand text-brand-foreground hover:bg-brand/90'>
                                    <a href={`/api/download/${book.slug}`}>
                                        <Download className='size-4' /> Download PDF
                                    </a>
                                </Button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

export default LibraryPage;
