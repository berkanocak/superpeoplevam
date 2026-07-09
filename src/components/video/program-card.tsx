import Image from 'next/image';
import Link from 'next/link';

import type { Program } from '@/lib/data/content';

import { Play } from 'lucide-react';

const ProgramCard = ({ program, priority = false }: { program: Program; priority?: boolean }) => {
    return (
        <Link
            href={`/programs/${program.slug}`}
            className='group flex h-full flex-col border-2 border-foreground bg-card transition-transform hover:-translate-y-1'>
            <div className='relative aspect-[16/10] overflow-hidden border-b-2 border-foreground'>
                <Image
                    src={`https://picsum.photos/seed/${program.coverSeed}/800/500`}
                    alt={program.title}
                    fill
                    priority={priority}
                    sizes='(max-width: 768px) 100vw, 33vw'
                    className='object-cover grayscale transition duration-300 group-hover:grayscale-0'
                />
                <span className='absolute top-0 left-0 border-r-2 border-b-2 border-foreground bg-brand px-2 py-1 mono-label text-brand-foreground'>
                    {program.level}
                </span>
                <span className='absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100'>
                    <span className='flex size-14 items-center justify-center border-2 border-background bg-brand text-brand-foreground'>
                        <Play className='size-6' />
                    </span>
                </span>
            </div>
            <div className='flex flex-1 flex-col p-5'>
                <h3 className='font-display text-xl font-black uppercase leading-none'>{program.title}</h3>
                <p className='mt-2 flex-1 text-sm text-muted-foreground'>{program.subtitle}</p>
                <div className='mt-4 flex items-center justify-between border-t-2 border-foreground pt-3 mono-label text-muted-foreground'>
                    <span>{program.weeks} WEEKS</span>
                    <span>{program.lessons.length} LESSONS</span>
                </div>
            </div>
        </Link>
    );
};

export default ProgramCard;
