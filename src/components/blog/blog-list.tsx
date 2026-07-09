'use client';

import { useState } from 'react';

import { categories, type Post } from '@/lib/data/content';
import { cn } from '@/lib/utils';
import PostCard from '@/components/blog/post-card';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const BlogList = ({ posts }: { posts: Post[] }) => {
    const [active, setActive] = useState<(typeof categories)[number]>('All');
    const reduce = useReducedMotion();

    const filtered = active === 'All' ? posts : posts.filter((p) => p.category === active);

    return (
        <div>
            {/* Kategori filtresi */}
            <div className='mb-10 flex flex-wrap gap-2'>
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActive(cat)}
                        className={cn(
                            'border-2 border-foreground px-4 py-2 mono-label transition-colors',
                            active === cat
                                ? 'bg-brand text-brand-foreground'
                                : 'bg-background text-foreground hover:bg-foreground hover:text-background'
                        )}>
                        {cat}
                    </button>
                ))}
            </div>

            <motion.div layout className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
                <AnimatePresence mode='popLayout'>
                    {filtered.map((post, i) => (
                        <motion.div
                            key={post.slug}
                            layout
                            initial={reduce ? false : { opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}>
                            <PostCard post={post} priority={i < 3} />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {filtered.length === 0 && (
                <p className='py-16 text-center text-muted-foreground'>No articles in this category yet.</p>
            )}
        </div>
    );
};

export default BlogList;
