'use client';

import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Sayfanın üstünde okuma ilerlemesini gösteren ince çubuk.
 * useScroll motion value kullanır (React state değil) — her karede re-render yok.
 */
const ReadingProgress = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

    return (
        <motion.div
            style={{ scaleX }}
            className='fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-brand'
            aria-hidden
        />
    );
};

export default ReadingProgress;
