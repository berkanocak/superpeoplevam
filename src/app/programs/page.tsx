import type { Metadata } from 'next';

import TopStrip from '@/components/brutal/top-strip';
import ProgramCard from '@/components/video/program-card';
import Reveal from '@/components/motion/reveal';
import { programs } from '@/lib/data/content';

export const metadata: Metadata = {
    title: 'Training Programs',
    description: 'Follow-along video training programs for every level. Strength, conditioning and mobility by Vincent.'
};

const ProgramsPage = () => {
    return (
        <>
            <TopStrip index='TRAINING / 01' label='VIDEO LIBRARY' />
            <div className='border-b-2 border-foreground'>
                <div className='container-x py-16 md:py-20'>
                    <Reveal className='mb-10 max-w-3xl'>
                        <p className='mono-label text-brand'>[ 01 / TRAINING LIBRARY ]</p>
                    <h1 className='mt-5 font-display text-[clamp(2.4rem,6vw,5rem)] font-black uppercase leading-[0.88]'>
                        Train with Vincent.
                    </h1>
                    <p className='mt-5 max-w-xl text-muted-foreground'>
                        Follow-along video programs you can do at home or in the gym. New programs added every month.
                        Watch the free previews, join to unlock everything.
                    </p>
                </Reveal>

                <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                    {programs.map((program, i) => (
                        <Reveal key={program.slug} delay={i * 0.08} className='h-full'>
                            <ProgramCard program={program} priority={i < 3} />
                        </Reveal>
                    ))}
                </div>
            </div>
            </div>
        </>
    );
};

export default ProgramsPage;
