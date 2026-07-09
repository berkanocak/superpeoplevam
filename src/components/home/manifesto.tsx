import { Barcode } from '@/components/brutal/crosshair';
import Reveal from '@/components/motion/reveal';

const Manifesto = () => {
    return (
        <section className='border-b-2 border-foreground bg-foreground text-background'>
            <div className='container-x py-16 md:py-24'>
                <div className='flex items-center justify-between mono-label text-background/55'>
                    <span>[ DOCTRINE ]</span>
                    <Barcode className='h-3.5 w-32 invert' />
                </div>

                <Reveal className='mt-10'>
                    <p className='font-display text-[clamp(2.4rem,7.5vw,7rem)] font-black uppercase leading-[0.86] tracking-[-0.03em]'>
                        You don&apos;t need
                        <br />
                        motivation. You need
                        <br />
                        a <span className='text-brand'>system.</span>
                    </p>
                </Reveal>

                <div className='mt-12 grid gap-px border-2 border-background bg-background sm:grid-cols-3'>
                    {[
                        { k: 'Built on', v: 'Repeatable habits' },
                        { k: 'Not built on', v: 'Hype or quick fixes' },
                        { k: 'Works for', v: 'Busy, real people' }
                    ].map((row) => (
                        <dl key={row.k} className='bg-foreground p-6'>
                            <dt className='mono-label text-background/55'>{row.k}</dt>
                            <dd className='mt-2 font-display text-xl font-black uppercase leading-tight'>{row.v}</dd>
                        </dl>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Manifesto;
