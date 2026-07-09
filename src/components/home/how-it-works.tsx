import Reveal from '@/components/motion/reveal';

const steps = [
    {
        no: '01',
        title: 'Choose',
        body: 'Pick a training program or grab an e-book. Watch the free previews before you commit to anything.'
    },
    {
        no: '02',
        title: 'Train',
        body: 'Follow along at home or in the gym. Clear instructions, real form, zero guesswork.'
    },
    {
        no: '03',
        title: 'Progress',
        body: 'Build habits that stick, get measurably stronger, and come back for new programs every month.'
    }
];

const HowItWorks = () => {
    return (
        <section className='border-b-2 border-foreground'>
            <div className='container-x flex flex-wrap items-end justify-between gap-4 py-12 md:py-14'>
                <h2 className='font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-black uppercase leading-[0.9]'>
                    The method.
                </h2>
                <p className='mono-label text-brand'>[ THREE STEPS / NO SHORTCUTS ]</p>
            </div>

            <div className='grid gap-px border-t-2 border-foreground bg-foreground md:grid-cols-3'>
                {steps.map((s, i) => (
                    <Reveal key={s.no} delay={i * 0.1} className='h-full'>
                        <div className='group flex h-full flex-col bg-background p-7 transition-colors hover:bg-brand hover:text-brand-foreground md:p-9'>
                            <span className='font-display text-[clamp(4rem,9vw,7rem)] font-black uppercase leading-[0.8] tracking-tighter'>
                                {s.no}
                            </span>
                            <h3 className='mt-6 font-display text-2xl font-black uppercase leading-none'>{s.title}</h3>
                            <p className='mt-3 text-sm leading-relaxed text-muted-foreground group-hover:text-brand-foreground/80'>
                                {s.body}
                            </p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
};

export default HowItWorks;
