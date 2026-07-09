import { Barcode } from '@/components/brutal/crosshair';

/** İç sayfaların üstündeki ince telemetri şeridi (sistem tutarlılığı). */
const TopStrip = ({ index, label }: { index: string; label: string }) => (
    <div className='border-b-2 border-foreground'>
        <div className='container-x flex h-9 items-center justify-between gap-4 mono-label text-muted-foreground'>
            <span>[ {index} ]</span>
            <Barcode className='hidden h-3.5 w-40 sm:block' />
            <span>{label}</span>
        </div>
    </div>
);

export default TopStrip;
