import Reveal from '@/components/motion/reveal';

import { BookOpen, HeartPulse, Video } from 'lucide-react';

const pillars = [
    {
        no: '01',
        icon: Video,
        title: 'Video Training',
        body: 'Follow-along workouts for every level: strength, mobility and conditioning. New programs every month.'
    },
    {
        no: '02',
        icon: BookOpen,
        title: 'Premium E-Books',
        body: 'Deep, practical guides on training, nutrition and mindset. Buy once, download instantly, keep forever.'
    },
    {
        no: '03',
        icon: HeartPulse,
        title: '1-on-1 Coaching',
        body: 'Work directly with Vincent. A plan built around your body, your goals and your schedule.'
    }
];

const Offerings = () => {
    return (
        <section id='training' className='border-b-2 border-foreground'>
            <div className='container-x py-16 md:py-20'>
                <Reveal className='max-w-3xl'>
                    <p className='mono-label text-brand'>[ 02 / WHAT YOU GET ]</p>
                    <h2 className='mt-5 font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-black uppercase leading-[0.9]'>
                        Everything you need to transform.
                    </h2>
                </Reveal>
            </div>

            <div className='grid gap-px border-y-2 border-foreground bg-foreground md:grid-cols-3'>
                {pillars.map((p, i) => (
                    <Reveal key={p.title} delay={i * 0.1} className='h-full'>
                        <div className='group flex h-full flex-col bg-background p-7 transition-colors hover:bg-foreground hover:text-background'>
                            <div className='flex items-center justify-between'>
                                <p.icon className='size-8' strokeWidth={1.5} />
                                <span className='font-display text-4xl font-black text-brand'>{p.no}</span>
                            </div>
                            <h3 className='mt-8 font-display text-2xl font-black uppercase leading-none'>{p.title}</h3>
                            <p className='mt-3 text-sm text-muted-foreground group-hover:text-background/70'>{p.body}</p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
};

export default Offerings;
