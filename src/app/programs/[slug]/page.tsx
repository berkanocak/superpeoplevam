import Link from 'next/link';
import { notFound } from 'next/navigation';

import type { Metadata } from 'next';

import { auth } from '@/auth';
import ProgramPlayer, { type PlayableLesson } from '@/components/video/program-player';
import { bunnyEmbedUrl, demoVideoFor, isBunnyEnabled } from '@/lib/bunny';
import { getProgram, programs } from '@/lib/data/content';

import { ArrowLeft } from 'lucide-react';

export const generateStaticParams = () => programs.map((p) => ({ slug: p.slug }));

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> => {
    const { slug } = await params;
    const program = getProgram(slug);
    if (!program) return { title: 'Program not found' };

    return { title: program.title, description: program.subtitle };
};

const ProgramDetailPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    const program = getProgram(slug);
    if (!program) notFound();

    const session = await auth();
    const isLoggedIn = Boolean(session?.user);

    // Her ders için oynatılabilir kaynağı hazırla (Bunny varsa embed, yoksa demo).
    const lessons: PlayableLesson[] = program.lessons.map((l) => {
        if (isBunnyEnabled && l.bunnyId) {
            return { id: l.id, title: l.title, duration: l.duration, free: l.free, kind: 'bunny', src: bunnyEmbedUrl(l.bunnyId) };
        }

        return { id: l.id, title: l.title, duration: l.duration, free: l.free, kind: 'demo', src: demoVideoFor(l.id) };
    });

    const poster = `https://picsum.photos/seed/${program.coverSeed}/1280/720`;

    return (
        <div className='container-x py-12 md:py-16'>
            <Link
                href='/programs'
                className='inline-flex items-center gap-1.5 mono-label text-muted-foreground transition-colors hover:text-foreground'>
                <ArrowLeft className='size-4' /> All programs
            </Link>

            <div className='mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-end'>
                <div>
                    <p className='mono-label text-brand'>
                        [ {program.level} / {program.weeks} WEEKS ]
                    </p>
                    <h1 className='mt-4 font-display text-[clamp(2.4rem,6vw,5rem)] font-black uppercase leading-[0.88]'>
                        {program.title}
                    </h1>
                </div>
                <p className='text-muted-foreground'>{program.description}</p>
            </div>

            <div className='mt-10'>
                <ProgramPlayer lessons={lessons} isLoggedIn={isLoggedIn} poster={poster} />
            </div>

            {!isLoggedIn && (
                <div className='mt-6 flex flex-wrap items-center gap-4 border-2 border-foreground bg-muted/40 p-5'>
                    <p className='flex-1 text-sm font-medium'>
                        You are watching free previews. Join SuperPeople to unlock every lesson in this program.
                    </p>
                    <Link
                        href='/signup'
                        className='border-2 border-foreground bg-brand px-6 py-3 font-display text-sm font-black uppercase tracking-wide text-brand-foreground transition-colors hover:bg-foreground hover:text-background'>
                        Join now
                    </Link>
                </div>
            )}
        </div>
    );
};

export default ProgramDetailPage;
