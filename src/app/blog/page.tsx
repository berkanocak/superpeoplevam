import Image from 'next/image';
import Link from 'next/link';

import type { Metadata } from 'next';

import TopStrip from '@/components/brutal/top-strip';
import BlogList from '@/components/blog/blog-list';
import Reveal from '@/components/motion/reveal';
import { posts } from '@/lib/data/content';
import { Button } from '@/registry/new-york-v4/ui/button';

import { ArrowRight, Clock } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Blog',
    description: 'Health, training, nutrition and mindset, explained simply. Practical articles from coach Vincent.'
};

const BlogIndexPage = () => {
    const featured = posts.find((p) => p.featured) ?? posts[0];
    const rest = posts.filter((p) => p.slug !== featured.slug);

    return (
        <>
            <TopStrip index='JOURNAL / 01' label='FIELD NOTES' />
            <div className='container-x py-16 md:py-20'>
            {/* Başlık */}
            <Reveal className='mb-12 max-w-2xl'>
                <p className='mb-3 mono-label text-brand'>[ THE JOURNAL ]</p>
                <h1 className='font-display text-[clamp(2.4rem,6vw,5rem)] font-black uppercase leading-[0.88]'>
                    Explained simply.
                </h1>
                <p className='mt-5 text-muted-foreground'>
                    No hype, no fads. Just practical advice you can actually use, written by coach Vincent.
                </p>
            </Reveal>

            {/* Öne çıkan yazı */}
            <Reveal>
                <Link
                    href={`/blog/${featured.slug}`}
                    className='group mb-16 grid items-center gap-8 border-2 border-foreground bg-card p-4 transition-transform hover:-translate-y-1 md:grid-cols-2 md:p-6'>
                    <div className='relative aspect-[16/11] overflow-hidden border-2 border-foreground'>
                        <Image
                            src={`https://picsum.photos/seed/${featured.coverSeed}/1000/700`}
                            alt={featured.title}
                            fill
                            priority
                            sizes='(max-width: 768px) 100vw, 50vw'
                            className='object-cover grayscale transition duration-300 group-hover:grayscale-0'
                        />
                        <span className='absolute top-0 left-0 border-r-2 border-b-2 border-foreground bg-brand px-2 py-1 mono-label text-brand-foreground'>
                            Featured
                        </span>
                    </div>
                    <div className='md:pr-6'>
                        <p className='mb-3 text-sm font-semibold text-brand'>{featured.category}</p>
                        <h2 className='text-2xl font-extrabold tracking-tight sm:text-3xl'>{featured.title}</h2>
                        <p className='mt-3 text-muted-foreground'>{featured.excerpt}</p>
                        <div className='mt-5 flex items-center gap-3 text-sm text-muted-foreground'>
                            <span>{featured.date}</span>
                            <span className='inline-flex items-center gap-1'>
                                <Clock className='size-3.5' /> {featured.readingTime}
                            </span>
                        </div>
                        <Button className='mt-6 bg-foreground text-background hover:bg-foreground/90'>
                            Read article <ArrowRight className='size-4' />
                        </Button>
                    </div>
                </Link>
            </Reveal>

            {/* Tüm yazılar (filtreli) */}
            <BlogList posts={rest} />
            </div>
        </>
    );
};

export default BlogIndexPage;
