import Reveal from '@/components/motion/reveal';

import { Check } from 'lucide-react';

const credentials = [
    'Certified personal trainer',
    'Health & nutrition author',
    'Programming for home & gym',
    'Form-first, no-nonsense coaching'
];

const Coach = () => {
    return (
        <section id='coach' className='border-b-2 border-foreground'>
            <div className='container-x grid items-stretch gap-0 md:grid-cols-2'>
                {/* Foto placeholder bloğu */}
                <div className='relative flex min-h-[20rem] flex-col justify-between border-b-2 border-foreground bg-foreground p-7 text-background md:border-b-0 md:border-r-2'>
                    <div className='flex items-start justify-between mono-label text-background/60'>
                        <span>[ COACH / FILE ]</span>
                        <span>ID 001</span>
                    </div>
                    <div>
                        <p className='font-display text-[clamp(3.5rem,10vw,8rem)] font-black uppercase leading-[0.85] text-brand'>
                            No
                            <br />
                            Shortcuts
                        </p>
                        <p className='mt-3 mono-label text-background/70'>JUST HONEST COACHING</p>
                    </div>
                </div>

                {/* Metin */}
                <Reveal className='flex flex-col justify-center p-8 md:p-12'>
                    <p className='mono-label text-brand'>[ 04 / MEET YOUR COACH ]</p>
                    <h2 className='mt-5 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-black uppercase leading-[0.9]'>
                        Hi, I&apos;m Vincent.
                    </h2>
                    <p className='mt-5 text-muted-foreground'>
                        I believe fitness should be simple, sustainable and built around your real life, not a
                        punishment. My programs, e-books and coaching give you a clear path forward, with no guesswork.
                    </p>
                    <ul className='mt-7 grid gap-px border-2 border-foreground bg-foreground sm:grid-cols-2'>
                        {credentials.map((c) => (
                            <li key={c} className='flex items-start gap-2.5 bg-background p-4 text-sm font-medium'>
                                <Check className='mt-0.5 size-4 shrink-0 text-brand' />
                                <span>{c}</span>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </section>
    );
};

export default Coach;
