import type { Metadata } from 'next';

import TopStrip from '@/components/brutal/top-strip';
import EbookCard from '@/components/shop/ebook-card';
import Reveal from '@/components/motion/reveal';
import { ebooks } from '@/lib/data/content';

import { BookOpen } from 'lucide-react';

export const metadata: Metadata = {
    title: 'E-Books',
    description: 'Premium, practical e-books on training, nutrition, recovery and mindset by coach Vincent.'
};

const EbooksPage = () => {
    return (
        <>
            <TopStrip index='STORE / 01' label='E-BOOK LIBRARY' />
            <div className='container-x py-16 md:py-20'>
            <Reveal className='mb-10 max-w-3xl'>
                <p className='inline-flex items-center gap-2 mono-label text-brand'>
                    <BookOpen className='size-4' /> [ THE LIBRARY ]
                </p>
                <h1 className='mt-5 font-display text-[clamp(2.4rem,6vw,5rem)] font-black uppercase leading-[0.88]'>
                    Move the needle.
                </h1>
                <p className='mt-5 max-w-xl text-muted-foreground'>
                    No-fluff guides you can start using today. Buy once, download instantly, keep forever.
                </p>
            </Reveal>

            <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
                {ebooks.map((book, i) => (
                    <Reveal key={book.slug} delay={i * 0.08}>
                        <EbookCard book={book} />
                    </Reveal>
                ))}
            </div>
            </div>
        </>
    );
};

export default EbooksPage;
