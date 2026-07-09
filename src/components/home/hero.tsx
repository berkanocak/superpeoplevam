import Link from 'next/link';

import { Barcode, Crosshair } from '@/components/brutal/crosshair';

import { ArrowRight } from 'lucide-react';

const stats = [
    { value: '03', label: 'Video programs' },
    { value: '04', label: 'Premium e-books' },
    { value: 'ALL', label: 'Levels welcome' },
    { value: 'FREE', label: 'Previews to start' }
];

const Hero = () => {
    return (
        <section className='border-b-2 border-foreground'>
            {/* Üst telemetri şeridi */}
            <div className='border-b-2 border-foreground'>
                <div className='container-x flex h-9 items-center justify-between gap-4 mono-label text-muted-foreground'>
                    <span>[ HOME / 001 ]</span>
                    <Barcode className='hidden h-3.5 w-40 sm:block' />
                    <span>STRENGTH SYSTEM / REV 3.0</span>
                </div>
            </div>

            <div className='relative overflow-hidden'>
                {/* köşe nişangahları */}
                <Crosshair className='top-0 left-0' />
                <Crosshair className='top-0 right-0 translate-x-1/2' />
                <Crosshair className='bottom-0 left-0 translate-y-1/2' />
                <Crosshair className='right-0 bottom-0 translate-x-1/2 translate-y-1/2' />

                <div className='container-x grid items-stretch gap-0 lg:grid-cols-[1.45fr_1fr]'>
                    {/* Sol: tipografi */}
                    <div className='flex gap-5 py-14 lg:border-r-2 lg:border-foreground lg:py-20 lg:pr-12'>
                        {/* dikey ray */}
                        <div className='hidden w-6 shrink-0 flex-col items-center justify-between border-r-2 border-foreground pr-4 lg:flex'>
                            <span className='mono-label rotate-180 [writing-mode:vertical-rl] text-muted-foreground'>
                                PERFORMANCE
                            </span>
                            <Barcode className='h-24 w-3' />
                        </div>

                        <div className='flex flex-col justify-center'>
                            <p className='mono-label text-muted-foreground'>[ NO. 001 / PERFORMANCE SYSTEM ]</p>
                            <h1 className='mt-6 font-display text-[clamp(3.2rem,10vw,9rem)] font-black uppercase leading-[0.82] tracking-[-0.045em]'>
                                Become
                                <br />
                                <span className='text-brand'>Superhuman</span>
                            </h1>
                            <p className='mt-7 max-w-md text-base text-foreground/80'>
                                Training programs, e-books and 1-on-1 coaching to build real strength, energy and habits
                                that last. No hype. Just the work.
                            </p>

                            <div className='mt-9 flex flex-wrap'>
                                <Link
                                    href='/programs'
                                    className='inline-flex items-center gap-2 border-2 border-foreground bg-brand px-7 py-4 font-display text-sm font-black uppercase tracking-wide text-brand-foreground transition-colors hover:bg-foreground hover:text-background'>
                                    Start training <ArrowRight className='size-4' />
                                </Link>
                                <Link
                                    href='/ebooks'
                                    className='inline-flex items-center gap-2 border-2 border-l-0 border-foreground px-7 py-4 font-display text-sm font-black uppercase tracking-wide transition-colors hover:bg-foreground hover:text-background'>
                                    Browse e-books
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Sağ: kenarlı blok */}
                    <div className='relative flex min-h-[22rem] flex-col justify-between bg-foreground p-6 text-background'>
                        <div className='flex items-start justify-between mono-label text-background/55'>
                            <span>[ UNIT / VINCENT ]</span>
                            <span>D-01</span>
                        </div>
                        <div className='hazard-stripe h-3 w-full' />
                        <div>
                            <p className='mono-label text-brand'>&gt;&gt;&gt; INTRO VIDEO</p>
                            <p className='mt-2 font-display text-[clamp(3rem,7vw,4.5rem)] font-black uppercase leading-[0.85]'>
                                Vincent
                            </p>
                            <p className='mt-2 text-sm text-background/70'>Personal trainer &amp; health author</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cetvel + stat ızgarası */}
            <div className='tick-rule h-3 border-y-2 border-foreground' aria-hidden />
            <div className='grid grid-cols-2 gap-px bg-foreground lg:grid-cols-4'>
                {stats.map((s) => (
                    <div key={s.label} className='bg-background px-5 py-6'>
                        <p className='font-display text-3xl font-black uppercase tracking-tight'>{s.value}</p>
                        <p className='mt-1 mono-label text-muted-foreground'>{s.label}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Hero;
