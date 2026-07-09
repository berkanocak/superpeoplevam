import Link from 'next/link';

import { cn } from '@/lib/utils';

/**
 * Geçici marka logosu (brutalist wordmark). Vincent'ın gerçek logosu gelince
 * bu bileşenin içi <Image .../> ile değiştirilecek.
 */
const BrandMark = ({ className, onDark = false }: { className?: string; onDark?: boolean }) => {
    return (
        <Link href='/' className={cn('group inline-flex items-center gap-2', className)} aria-label='SuperPeople'>
            <span className='flex size-8 items-center justify-center bg-brand font-display text-base font-black text-brand-foreground'>
                S
            </span>
            <span
                className={cn(
                    'font-display text-lg font-black uppercase tracking-tight',
                    onDark ? 'text-white' : 'text-foreground'
                )}>
                Super<span className='text-brand'>People</span>
            </span>
        </Link>
    );
};

export default BrandMark;
