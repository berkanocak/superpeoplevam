'use client';

import { useState } from 'react';

import { cn } from '@/lib/utils';

import { Minus, Plus } from 'lucide-react';

const faqs = [
    {
        q: 'Do I need a gym, or can I train at home?',
        a: 'Both work. Every program includes home and gym options, so you can train with whatever equipment you have, or none at all.'
    },
    {
        q: 'I am a complete beginner. Is this for me?',
        a: 'Yes. There are dedicated beginner programs that teach the lifts step by step, and you can watch the free previews before you commit to anything.'
    },
    {
        q: 'What do I get with a membership?',
        a: 'Full access to the video training library, every e-book included, and new programs added each month. You can cancel anytime, no contract.'
    },
    {
        q: 'How do the e-books work?',
        a: 'Buy once and you get an instant PDF download you keep forever. You can read it on your phone, tablet or computer, online or offline.'
    },
    {
        q: 'How is 1-on-1 coaching different from the programs?',
        a: 'Coaching is built around you. Vincent creates a custom training and nutrition plan, checks in with you weekly, and adjusts as you progress.'
    },
    {
        q: 'What if something is not right?',
        a: 'Just reach out. If you have a problem with a purchase or your account, contact us and we will sort it out.'
    }
];

const Faq = () => {
    const [open, setOpen] = useState<number | null>(0);

    return (
        <section id='faq' className='border-b-2 border-foreground'>
            <div className='container-x grid gap-8 py-16 md:grid-cols-[1fr_1.6fr] md:gap-12 md:py-20'>
                {/* Sol başlık */}
                <div>
                    <p className='mono-label text-brand'>[ FAQ / SUPPORT ]</p>
                    <h2 className='mt-5 font-display text-[clamp(2.2rem,5vw,4rem)] font-black uppercase leading-[0.9]'>
                        Questions? Answered.
                    </h2>
                    <p className='mt-5 text-sm text-muted-foreground'>
                        Still not sure about something? Reach out and Vincent will get back to you.
                    </p>
                </div>

                {/* Akordeon */}
                <div className='border-2 border-foreground'>
                    {faqs.map((item, i) => {
                        const isOpen = open === i;

                        return (
                            <div key={item.q} className={cn(i > 0 && 'border-t-2 border-foreground')}>
                                <button
                                    onClick={() => setOpen(isOpen ? null : i)}
                                    aria-expanded={isOpen}
                                    className={cn(
                                        'flex w-full items-center gap-4 px-5 py-5 text-left transition-colors',
                                        isOpen ? 'bg-foreground text-background' : 'hover:bg-muted'
                                    )}>
                                    <span className='font-display text-sm font-black'>
                                        {String(i + 1).padStart(2, '0')}
                                    </span>
                                    <span className='flex-1 text-base font-semibold'>{item.q}</span>
                                    {isOpen ? (
                                        <Minus className='size-5 shrink-0 text-brand' />
                                    ) : (
                                        <Plus className='size-5 shrink-0' />
                                    )}
                                </button>
                                <div
                                    className='grid transition-[grid-template-rows] duration-300 ease-out'
                                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                                    <div className='overflow-hidden'>
                                        <p className='px-5 pb-5 text-sm leading-relaxed text-muted-foreground'>
                                            {item.a}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Faq;
