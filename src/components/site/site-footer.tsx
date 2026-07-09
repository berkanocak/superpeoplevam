import Link from 'next/link';

import { Instagram, Twitter, Youtube } from 'lucide-react';

const footerNav = [
    {
        title: 'Explore',
        links: [
            { label: 'Training', href: '/programs' },
            { label: 'E-Books', href: '/ebooks' },
            { label: 'Blog', href: '/blog' },
            { label: 'Membership', href: '/#membership' }
        ]
    },
    {
        title: 'Company',
        links: [
            { label: 'About Vincent', href: '/#coach' },
            { label: 'Contact', href: '#' },
            { label: 'FAQ', href: '#' }
        ]
    },
    {
        title: 'Legal',
        links: [
            { label: 'Terms', href: '#' },
            { label: 'Privacy', href: '#' },
            { label: 'Refunds', href: '#' }
        ]
    }
];

const SiteFooter = () => {
    return (
        <footer className='bg-foreground text-background'>
            <div className='hazard-stripe h-3 w-full' />

            {/* Dev wordmark */}
            <div className='container-x border-b border-background/20 py-10'>
                <p className='font-display text-[clamp(3rem,14vw,12rem)] font-black uppercase leading-none tracking-[-0.04em]'>
                    Super<span className='text-brand'>People</span>
                    <span className='align-top text-2xl'>®</span>
                </p>
            </div>

            <div className='container-x grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]'>
                <div className='space-y-4'>
                    <p className='max-w-xs text-sm text-background/60'>
                        Become a stronger, healthier, more capable version of yourself. Training, e-books and coaching by
                        Vincent.
                    </p>
                    <div className='flex'>
                        {[Instagram, Youtube, Twitter].map((Icon, i) => (
                            <Link
                                key={i}
                                href='#'
                                className='flex size-10 items-center justify-center border-2 border-r-0 border-background/40 transition-colors last:border-r-2 hover:bg-brand hover:text-brand-foreground'>
                                <Icon className='size-4' />
                            </Link>
                        ))}
                    </div>
                </div>

                {footerNav.map((col) => (
                    <div key={col.title}>
                        <h4 className='mb-4 mono-label text-brand'>{col.title}</h4>
                        <ul className='space-y-2.5'>
                            {col.links.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className='mono-label text-background/70 transition-colors hover:text-background'>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className='border-t border-background/20'>
                <div className='container-x flex flex-col items-center justify-between gap-2 py-6 mono-label text-background/50 sm:flex-row'>
                    <span>© {new Date().getFullYear()} SUPERPEOPLE® / ALL RIGHTS RESERVED</span>
                    <span>UNIT D-01 / REV 3.0</span>
                </div>
            </div>
        </footer>
    );
};

export default SiteFooter;
