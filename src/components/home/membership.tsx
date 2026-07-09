import Link from 'next/link';

import Reveal from '@/components/motion/reveal';
import { plans } from '@/lib/data/content';
import { cn } from '@/lib/utils';

import { Check } from 'lucide-react';

const Membership = () => {
    return (
        <section id='membership' className='border-b-2 border-foreground'>
            <div className='container-x py-16 md:py-20'>
                <Reveal className='mb-10 max-w-3xl'>
                    <p className='mono-label text-brand'>[ 05 / MEMBERSHIP ]</p>
                    <h2 className='mt-5 font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-black uppercase leading-[0.9]'>
                        Pick your level.
                    </h2>
                    <p className='mt-4 text-muted-foreground'>Start free. Upgrade when you are ready. Cancel anytime.</p>
                </Reveal>

                <div className='grid gap-px border-2 border-foreground bg-foreground lg:grid-cols-3'>
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={cn(
                                'flex flex-col p-8',
                                plan.highlighted ? 'bg-foreground text-background' : 'bg-background'
                            )}>
                            <div className='flex items-center justify-between'>
                                <h3 className='font-display text-xl font-black uppercase'>{plan.name}</h3>
                                {plan.highlighted && (
                                    <span className='bg-brand px-2 py-1 mono-label text-brand-foreground'>RECOMMENDED</span>
                                )}
                            </div>
                            <p
                                className={cn(
                                    'mt-2 text-sm',
                                    plan.highlighted ? 'text-background/70' : 'text-muted-foreground'
                                )}>
                                {plan.description}
                            </p>
                            <div className='mt-6 flex items-end gap-1'>
                                <span className='font-display text-5xl font-black uppercase tracking-tight'>
                                    {plan.price}
                                </span>
                                <span
                                    className={cn(
                                        'mb-1.5 mono-label',
                                        plan.highlighted ? 'text-background/70' : 'text-muted-foreground'
                                    )}>
                                    {plan.cadence}
                                </span>
                            </div>

                            <ul className='mt-7 flex-1 space-y-3'>
                                {plan.features.map((f) => (
                                    <li key={f} className='flex items-start gap-2.5 text-sm'>
                                        <Check className='mt-0.5 size-4 shrink-0 text-brand' />
                                        <span>{f}</span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href='/signup'
                                className={cn(
                                    'mt-8 inline-flex items-center justify-center border-2 px-4 py-3.5 font-display text-sm font-black uppercase tracking-wide transition-colors',
                                    plan.highlighted
                                        ? 'border-background bg-brand text-brand-foreground hover:bg-background hover:text-foreground'
                                        : 'border-foreground bg-foreground text-background hover:bg-brand hover:text-brand-foreground hover:border-brand'
                                )}>
                                {plan.price === 'Free' ? 'Get started' : 'Choose plan'}
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Membership;
