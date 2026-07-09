'use client';

import type { ReactNode } from 'react';

import { motion, useReducedMotion } from 'motion/react';

/**
 * Görünüm alanına girince yumuşakça beliren sarmalayıcı.
 * prefers-reduced-motion açıksa anında gösterir (erişilebilirlik).
 */
const Reveal = ({
    children,
    delay = 0,
    y = 24,
    className
}: {
    children: ReactNode;
    delay?: number;
    y?: number;
    className?: string;
}) => {
    const reduce = useReducedMotion();

    return (
        <motion.div
            className={className}
            initial={reduce ? false : { opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}>
            {children}
        </motion.div>
    );
};

export default Reveal;
