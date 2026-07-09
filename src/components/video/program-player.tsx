'use client';

import { useState } from 'react';

import Link from 'next/link';

import { cn } from '@/lib/utils';

import { Lock, Play } from 'lucide-react';

export type PlayableLesson = {
    id: string;
    title: string;
    duration: string;
    free?: boolean;
    kind: 'bunny' | 'demo';
    src: string;
};

const ProgramPlayer = ({
    lessons,
    isLoggedIn,
    poster
}: {
    lessons: PlayableLesson[];
    isLoggedIn: boolean;
    poster: string;
}) => {
    const [activeId, setActiveId] = useState(lessons[0]?.id);
    const active = lessons.find((l) => l.id === activeId) ?? lessons[0];

    const canWatch = (l: PlayableLesson) => isLoggedIn || Boolean(l.free);

    return (
        <div className='grid gap-px border-2 border-foreground bg-foreground lg:grid-cols-[1.6fr_1fr]'>
            {/* Oynatıcı */}
            <div className='bg-background'>
                <div className='relative aspect-video bg-foreground'>
                    {canWatch(active) ? (
                        active.kind === 'bunny' ? (
                            <iframe
                                key={active.id}
                                src={active.src}
                                title={active.title}
                                loading='lazy'
                                allow='accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture'
                                allowFullScreen
                                className='absolute inset-0 size-full'
                            />
                        ) : (
                            <video
                                key={active.id}
                                src={active.src}
                                poster={poster}
                                controls
                                playsInline
                                className='absolute inset-0 size-full object-cover'
                            />
                        )
                    ) : (
                        // Kilitli durum
                        <div className='absolute inset-0 flex flex-col items-center justify-center gap-4 bg-foreground p-6 text-center text-background'>
                            <Lock className='size-9 text-brand' />
                            <div>
                                <p className='font-display text-2xl font-black uppercase'>Members only</p>
                                <p className='mt-1 text-sm text-background/60'>Join to unlock the full program.</p>
                            </div>
                            <Link
                                href='/signup'
                                className='border-2 border-background bg-brand px-6 py-3 font-display text-sm font-black uppercase tracking-wide text-brand-foreground transition-colors hover:bg-background hover:text-foreground'>
                                Join now
                            </Link>
                        </div>
                    )}
                </div>
                <div className='flex items-center justify-between border-t-2 border-foreground px-5 py-4'>
                    <p className='font-display text-lg font-black uppercase leading-none'>{active.title}</p>
                    <span className='mono-label text-muted-foreground'>{active.duration}</span>
                </div>
                {active.kind === 'demo' && (
                    <p className='border-t border-foreground/20 px-5 py-2 mono-label text-muted-foreground'>
                        DEMO PLAYBACK — replace with Bunny Stream in production
                    </p>
                )}
            </div>

            {/* Ders listesi */}
            <div className='flex flex-col bg-background'>
                <div className='border-b-2 border-foreground px-5 py-4 mono-label'>
                    [ {lessons.length} LESSONS ]
                </div>
                <ul className='flex-1 divide-y divide-foreground/15'>
                    {lessons.map((l, i) => {
                        const locked = !canWatch(l);
                        const isActive = l.id === active.id;

                        return (
                            <li key={l.id}>
                                <button
                                    onClick={() => setActiveId(l.id)}
                                    className={cn(
                                        'flex w-full items-center gap-3 px-5 py-4 text-left transition-colors',
                                        isActive ? 'bg-brand text-brand-foreground' : 'hover:bg-muted'
                                    )}>
                                    <span className='font-display text-sm font-black'>
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    {locked ? (
                                        <Lock className='size-4 shrink-0' />
                                    ) : (
                                        <Play className='size-4 shrink-0' />
                                    )}
                                    <span className='min-w-0 flex-1'>
                                        <span className='block truncate text-sm font-semibold'>{l.title}</span>
                                        <span
                                            className={cn(
                                                'mono-label',
                                                isActive ? 'text-brand-foreground/70' : 'text-muted-foreground'
                                            )}>
                                            {l.duration}
                                            {l.free ? ' / FREE' : ''}
                                        </span>
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};

export default ProgramPlayer;
