import Link from 'next/link';

import PostCard from '@/components/blog/post-card';
import Reveal from '@/components/motion/reveal';
import { posts } from '@/lib/data/content';

import { ArrowRight } from 'lucide-react';

const BlogPreview = () => {
    return (
        <section id='blog' className='border-b-2 border-foreground'>
            <div className='container-x py-16 md:py-20'>
                <Reveal className='mb-10 flex flex-wrap items-end justify-between gap-6'>
                    <div className='max-w-2xl'>
                        <p className='mono-label text-brand'>[ 06 / THE JOURNAL ]</p>
                        <h2 className='mt-5 font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-black uppercase leading-[0.9]'>
                            Field notes on getting strong.
                        </h2>
                    </div>
                    <Link
                        href='/blog'
                        className='inline-flex items-center gap-2 border-2 border-foreground px-5 py-3 mono-label transition-colors hover:bg-foreground hover:text-background'>
                        All articles <ArrowRight className='size-4' />
                    </Link>
                </Reveal>

                <div className='grid gap-5 md:grid-cols-3'>
                    {posts.map((post, i) => (
                        <Reveal key={post.slug} delay={i * 0.08} className='h-full'>
                            <PostCard post={post} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BlogPreview;
