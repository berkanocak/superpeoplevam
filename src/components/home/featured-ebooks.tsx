import Link from 'next/link';

import EbookCard from '@/components/shop/ebook-card';
import Reveal from '@/components/motion/reveal';
import { ebooks } from '@/lib/data/content';

import { ArrowRight } from 'lucide-react';

const FeaturedEbooks = () => {
    return (
        <section id='ebooks' className='border-b-2 border-foreground'>
            <div className='container-x py-16 md:py-20'>
                <Reveal className='mb-10 flex flex-wrap items-end justify-between gap-6'>
                    <div className='max-w-xl'>
                        <p className='mono-label text-brand'>[ 03 / THE LIBRARY ]</p>
                        <h2 className='mt-5 font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-black uppercase leading-[0.9]'>
                            Featured e-books
                        </h2>
                    </div>
                    <Link
                        href='/ebooks'
                        className='inline-flex items-center gap-2 border-2 border-foreground px-5 py-3 mono-label transition-colors hover:bg-foreground hover:text-background'>
                        View all <ArrowRight className='size-4' />
                    </Link>
                </Reveal>

                <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
                    {ebooks.map((book, i) => (
                        <Reveal key={book.slug} delay={i * 0.08} className='h-full'>
                            <EbookCard book={book} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedEbooks;
