import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import type { Metadata } from 'next';

import ReadingProgress from '@/components/blog/reading-progress';
import PostCard from '@/components/blog/post-card';
import Reveal from '@/components/motion/reveal';
import { type Block, getPost, getRelated, posts } from '@/lib/data/content';

import { ArrowLeft, Clock } from 'lucide-react';

export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> => {
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) return { title: 'Article not found' };

    return {
        title: post.title,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            type: 'article',
            images: [`https://picsum.photos/seed/${post.coverSeed}/1200/630`]
        }
    };
};

const renderBlock = (block: Block, i: number) => {
    switch (block.type) {
        case 'h2':
            return (
                <h2 key={i} className='scroll-mt-24'>
                    {block.text}
                </h2>
            );
        case 'quote':
            return (
                <blockquote key={i}>
                    <p>{block.text}</p>
                    {block.cite && <cite className='text-sm font-semibold not-italic text-brand'>{block.cite}</cite>}
                </blockquote>
            );
        case 'list':
            return (
                <ul key={i}>
                    {block.items.map((item, j) => (
                        <li key={j}>{item}</li>
                    ))}
                </ul>
            );
        default:
            return <p key={i}>{block.text}</p>;
    }
};

const ArticlePage = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) notFound();

    const related = getRelated(slug);

    return (
        <article>
            <ReadingProgress />

            {/* Üst başlık + meta */}
            <div className='container-x max-w-3xl pt-12 md:pt-16'>
                <Link
                    href='/blog'
                    className='inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground'>
                    <ArrowLeft className='size-4' /> Back to blog
                </Link>
                <p className='mt-6 text-sm font-semibold text-brand'>{post.category}</p>
                <h1 className='mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl'>{post.title}</h1>
                <div className='mt-6 flex items-center gap-3 text-sm text-muted-foreground'>
                    <span className='flex size-9 items-center justify-center border-2 border-foreground bg-brand font-display text-sm font-black text-brand-foreground'>
                        {post.author.name.charAt(0)}
                    </span>
                    <div>
                        <p className='font-medium text-foreground'>{post.author.name}</p>
                        <p className='flex items-center gap-2 text-xs'>
                            {post.date}
                            <span className='inline-flex items-center gap-1'>
                                <Clock className='size-3' /> {post.readingTime}
                            </span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Kapak görseli */}
            <div className='container-x mt-8 max-w-4xl'>
                <div className='relative aspect-[16/9] overflow-hidden border-2 border-foreground'>
                    <Image
                        src={`https://picsum.photos/seed/${post.coverSeed}/1280/720`}
                        alt={post.title}
                        fill
                        priority
                        sizes='(max-width: 1024px) 100vw, 1024px'
                        className='object-cover'
                    />
                </div>
            </div>

            {/* Gövde */}
            <div className='container-x max-w-3xl py-12 md:py-16'>
                <div className='prose prose-lg prose-brand max-w-none prose-headings:font-extrabold prose-headings:tracking-tight prose-blockquote:border-l-4 prose-blockquote:border-brand prose-blockquote:bg-muted/40 prose-blockquote:py-1 prose-blockquote:not-italic'>
                    {post.body.map(renderBlock)}
                </div>
            </div>

            {/* İlgili yazılar */}
            {related.length > 0 && (
                <section className='border-t border-border/60 bg-muted/30'>
                    <div className='container-x py-16'>
                        <Reveal>
                            <h2 className='mb-8 text-2xl font-extrabold tracking-tight'>Keep reading</h2>
                        </Reveal>
                        <div className='grid gap-6 sm:grid-cols-2'>
                            {related.map((p) => (
                                <PostCard key={p.slug} post={p} />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </article>
    );
};

export default ArticlePage;
