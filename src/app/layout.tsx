import type { ReactNode } from 'react';

import type { Metadata } from 'next';
import { Archivo_Black } from 'next/font/google';
import localFont from 'next/font/local';

import { auth } from '@/auth';
import SiteFooter from '@/components/site/site-footer';
import SiteHeader from '@/components/site/site-header';
import '@/app/globals.css';
import { Toaster } from '@/registry/new-york-v4/ui/sonner';

const geistSans = localFont({
    src: './fonts/GeistVF.woff',
    variable: '--font-geist-sans',
    weight: '100 900'
});
const geistMono = localFont({
    src: './fonts/GeistMonoVF.woff',
    variable: '--font-geist-mono',
    weight: '100 900'
});
const archivoBlack = Archivo_Black({
    subsets: ['latin'],
    weight: '400',
    variable: '--font-archivo'
});

export const metadata: Metadata = {
    title: {
        default: 'SuperPeople. Training, E-Books & Coaching by Vincent',
        template: '%s · SuperPeople'
    },
    description:
        'Become a superhuman version of yourself. Science-backed training programs, e-books and 1-on-1 coaching to build strength, energy and lasting healthy habits.',
    keywords: ['personal training', 'fitness e-books', 'online coaching', 'healthy living', 'nutrition', 'workout programs']
};

const Layout = async ({ children }: Readonly<{ children: ReactNode }>) => {
    const session = await auth();

    return (
        <html lang='en'>
            <body
                className={`${geistSans.variable} ${geistMono.variable} ${archivoBlack.variable} bg-background text-foreground overscroll-none antialiased`}>
                <div className='grain-overlay' aria-hidden />
                <SiteHeader user={session?.user ?? null} />
                <main>{children}</main>
                <SiteFooter />
                <Toaster />
            </body>
        </html>
    );
};

export default Layout;
