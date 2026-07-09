import Link from 'next/link';

import type { Ebook } from '@/lib/data/content';

const EbookCard = ({ book }: { book: Ebook }) => {
    return (
        <Link
            href={`/ebooks/${book.slug}`}
            className='group flex flex-col border-2 border-foreground bg-card transition-transform hover:-translate-y-1'>
            <div className={`relative aspect-[3/4] border-b-2 border-foreground ${book.accent}`}>
                <span className='absolute top-0 left-0 border-r-2 border-b-2 border-current px-2 py-1 mono-label'>
                    {book.tag}
                </span>
                <div className='flex h-full items-end p-4'>
                    <span className='font-display text-xl font-black uppercase leading-none'>{book.title}</span>
                </div>
            </div>
            <div className='flex flex-1 flex-col p-4'>
                <p className='flex-1 text-sm text-muted-foreground'>{book.subtitle}</p>
                <div className='mt-4 flex items-center justify-between border-t-2 border-foreground pt-3'>
                    <span className='font-display text-xl font-black text-brand'>${book.price}</span>
                    <span className='mono-label text-muted-foreground'>{book.pages} PP</span>
                </div>
            </div>
        </Link>
    );
};

export default EbookCard;
