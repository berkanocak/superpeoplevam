import Image from 'next/image';
import Link from 'next/link';

import type { Post } from '@/lib/data/content';

const PostCard = ({ post, priority = false }: { post: Post; priority?: boolean }) => {
    return (
        <Link
            href={`/blog/${post.slug}`}
            className='group flex h-full flex-col border-2 border-foreground bg-card transition-transform hover:-translate-y-1'>
            <div className='relative aspect-[16/10] overflow-hidden border-b-2 border-foreground'>
                <Image
                    src={`https://picsum.photos/seed/${post.coverSeed}/800/500`}
                    alt={post.title}
                    fill
                    priority={priority}
                    sizes='(max-width: 768px) 100vw, 33vw'
                    className='object-cover grayscale transition duration-300 group-hover:grayscale-0'
                />
                <span className='absolute top-0 left-0 border-r-2 border-b-2 border-foreground bg-brand px-2 py-1 mono-label text-brand-foreground'>
                    {post.category}
                </span>
            </div>
            <div className='flex flex-1 flex-col p-5'>
                <h3 className='font-display text-lg font-black uppercase leading-tight tracking-tight transition-colors group-hover:text-brand'>
                    {post.title}
                </h3>
                <p className='mt-2 flex-1 text-sm text-muted-foreground'>{post.excerpt}</p>
                <div className='mt-4 flex items-center justify-between border-t-2 border-foreground pt-3 mono-label text-muted-foreground'>
                    <span>{post.date}</span>
                    <span>{post.readingTime}</span>
                </div>
            </div>
        </Link>
    );
};

export default PostCard;
