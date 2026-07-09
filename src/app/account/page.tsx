import Link from 'next/link';
import { redirect } from 'next/navigation';

import type { Metadata } from 'next';

import { auth } from '@/auth';
import { logoutAction } from '@/lib/actions/auth';
import { ebooks, programs } from '@/lib/data/content';
import { getPurchasedSlugs } from '@/lib/data/purchases';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Card } from '@/registry/new-york-v4/ui/card';

import { ArrowRight, BookOpen, Download, LogOut, PlayCircle, Sparkles } from 'lucide-react';

export const metadata: Metadata = { title: 'My account' };

const AccountPage = async () => {
    const session = await auth();
    if (!session?.user) redirect('/login');

    const firstName = session.user.name?.split(' ')[0] ?? 'there';
    const ownedSlugs = await getPurchasedSlugs(session.user.id);
    const owned = ebooks.filter((b) => ownedSlugs.includes(b.slug));

    return (
        <div className='container-x py-12 md:py-16'>
            {/* Karşılama */}
            <div className='flex flex-wrap items-end justify-between gap-4'>
                <div>
                    <p className='text-sm font-semibold text-brand'>Your dashboard</p>
                    <h1 className='mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl'>
                        Welcome back, {firstName}.
                    </h1>
                    <p className='mt-2 text-muted-foreground'>{session.user.email}</p>
                </div>
                <form action={logoutAction}>
                    <Button type='submit' variant='outline'>
                        <LogOut className='size-4' /> Log out
                    </Button>
                </form>
            </div>

            {/* Üyelik durumu */}
            <Card className='mt-8 flex flex-wrap items-center justify-between gap-4 border-brand/30 bg-brand-muted/40 p-6'>
                <div className='flex items-center gap-3'>
                    <span className='flex size-11 items-center justify-center bg-brand text-brand-foreground'>
                        <Sparkles className='size-5' />
                    </span>
                    <div>
                        <p className='font-bold'>Starter plan</p>
                        <p className='text-sm text-muted-foreground'>
                            Upgrade to unlock the full video library and all e-books.
                        </p>
                    </div>
                </div>
                <Button asChild className='bg-brand text-brand-foreground hover:bg-brand/90'>
                    <Link href='/#membership'>Upgrade plan</Link>
                </Button>
            </Card>

            {/* Bölümler */}
            <div className='mt-10 grid gap-6 lg:grid-cols-2'>
                {/* Kütüphane — satın alınan e-kitaplar */}
                <Card className='flex flex-col p-6'>
                    <div className='mb-4 flex items-center justify-between'>
                        <div className='flex items-center gap-2'>
                            <BookOpen className='size-5 text-brand' />
                            <h2 className='text-lg font-bold'>My library</h2>
                        </div>
                        <Link
                            href='/account/library'
                            className='inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline'>
                            View all <ArrowRight className='size-3.5' />
                        </Link>
                    </div>

                    {owned.length === 0 ? (
                        <>
                            <p className='mb-5 flex-1 text-sm text-muted-foreground'>
                                You have not bought any e-books yet. Browse the store to get started.
                            </p>
                            <Button asChild variant='outline' className='self-start'>
                                <Link href='/ebooks'>Browse e-books</Link>
                            </Button>
                        </>
                    ) : (
                        <div className='space-y-3'>
                            {owned.slice(0, 3).map((book) => (
                                <div
                                    key={book.slug}
                                    className='flex items-center gap-3 border-2 border-foreground p-3'>
                                    <span className={`size-12 shrink-0 ${book.accent}`} />
                                    <div className='min-w-0 flex-1'>
                                        <p className='truncate text-sm font-semibold'>{book.title}</p>
                                        <p className='text-xs text-muted-foreground'>Ready to download</p>
                                    </div>
                                    <a
                                        href={`/api/download/${book.slug}`}
                                        className='inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline'>
                                        <Download className='size-4' />
                                    </a>
                                </div>
                            ))}
                        </div>
                    )}
                </Card>

                {/* Programlar — video kütüphanesi */}
                <Card className='flex flex-col p-6'>
                    <div className='mb-4 flex items-center justify-between'>
                        <div className='flex items-center gap-2'>
                            <PlayCircle className='size-5 text-brand' />
                            <h2 className='text-lg font-bold'>My programs</h2>
                        </div>
                        <Link
                            href='/programs'
                            className='inline-flex items-center gap-1 mono-label text-brand hover:underline'>
                            View all <ArrowRight className='size-3.5' />
                        </Link>
                    </div>
                    <div className='space-y-3'>
                        {programs.slice(0, 3).map((program) => (
                            <Link
                                key={program.slug}
                                href={`/programs/${program.slug}`}
                                className='flex items-center gap-3 border-2 border-foreground p-3 transition-colors hover:bg-foreground hover:text-background'>
                                <span className={`flex size-12 shrink-0 items-center justify-center ${program.accent}`}>
                                    <PlayCircle className='size-5' />
                                </span>
                                <div className='min-w-0 flex-1'>
                                    <p className='truncate text-sm font-semibold'>{program.title}</p>
                                    <p className='mono-label text-muted-foreground'>
                                        {program.lessons.length} LESSONS / {program.weeks} WK
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default AccountPage;
