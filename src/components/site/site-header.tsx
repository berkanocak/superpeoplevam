'use client';

import { useState } from 'react';

import Link from 'next/link';

import BrandMark from '@/components/site/brand-mark';

import { Menu, X } from 'lucide-react';

const navLinks = [
    { href: '/programs', label: 'Training' },
    { href: '/ebooks', label: 'E-Books' },
    { href: '/blog', label: 'Blog' },
    { href: '/#membership', label: 'Membership' }
];

const SiteHeader = ({ user }: { user?: { name?: string | null } | null }) => {
    const [open, setOpen] = useState(false);

    return (
        <header className='sticky top-0 z-50 w-full border-b-2 border-foreground bg-background'>
            {/* Telemetri şeridi */}
            <div className='hidden border-b border-foreground/20 md:block'>
                <div className='container-x flex h-7 items-center justify-between mono-label text-muted-foreground'>
                    <span>SUPERPEOPLE® / PERFORMANCE SYSTEMS</span>
                    <span className='flex items-center gap-2'>
                        <span className='size-1.5 bg-brand' /> REV 3.0 — EST. 2026
                    </span>
                </div>
            </div>

            <div className='container-x flex h-16 items-center justify-between'>
                <BrandMark />

                <nav className='hidden items-center gap-8 md:flex'>
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className='mono-label text-foreground transition-colors hover:text-brand'>
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className='hidden items-center md:flex'>
                    {user ? (
                        <Link
                            href='/account'
                            className='border-2 border-foreground bg-brand px-4 py-2 mono-label text-brand-foreground transition-colors hover:bg-foreground hover:text-background'>
                            [ Account ]
                        </Link>
                    ) : (
                        <div className='flex items-center'>
                            <Link
                                href='/login'
                                className='border-2 border-r-0 border-foreground px-4 py-2 mono-label transition-colors hover:bg-foreground hover:text-background'>
                                Log in
                            </Link>
                            <Link
                                href='/signup'
                                className='border-2 border-foreground bg-brand px-4 py-2 mono-label text-brand-foreground transition-colors hover:bg-foreground hover:text-background'>
                                Join now
                            </Link>
                        </div>
                    )}
                </div>

                <button
                    className='inline-flex size-9 items-center justify-center border-2 border-foreground md:hidden'
                    onClick={() => setOpen((v) => !v)}
                    aria-label='Toggle menu'>
                    {open ? <X className='size-5' /> : <Menu className='size-5' />}
                </button>
            </div>

            {open && (
                <div className='border-t-2 border-foreground bg-background md:hidden'>
                    <nav className='container-x flex flex-col py-2'>
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className='border-b border-foreground/20 py-3 mono-label hover:text-brand'>
                                {link.label}
                            </Link>
                        ))}
                        <div className='mt-3 flex'>
                            {user ? (
                                <Link
                                    href='/account'
                                    onClick={() => setOpen(false)}
                                    className='flex-1 border-2 border-foreground bg-brand px-4 py-3 text-center mono-label text-brand-foreground'>
                                    [ Account ]
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href='/login'
                                        onClick={() => setOpen(false)}
                                        className='flex-1 border-2 border-r-0 border-foreground px-4 py-3 text-center mono-label'>
                                        Log in
                                    </Link>
                                    <Link
                                        href='/signup'
                                        onClick={() => setOpen(false)}
                                        className='flex-1 border-2 border-foreground bg-brand px-4 py-3 text-center mono-label text-brand-foreground'>
                                        Join now
                                    </Link>
                                </>
                            )}
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default SiteHeader;
