import { cn } from '@/lib/utils';

/** Izgara kesişimi nişangahı (+). Köşelere mutlak konumlandırılır. */
export const Crosshair = ({ className }: { className?: string }) => (
    <span
        aria-hidden
        className={cn('pointer-events-none absolute z-10 size-4 -translate-x-1/2 -translate-y-1/2', className)}>
        <span className='absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-foreground' />
        <span className='absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-foreground' />
    </span>
);

/** Dikey barkod şeridi. */
export const Barcode = ({ className }: { className?: string }) => (
    <span aria-hidden className={cn('barcode block', className)} />
);

export default Crosshair;
