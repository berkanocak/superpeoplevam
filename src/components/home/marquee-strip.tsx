const words = ['Strength', 'Conditioning', 'Mobility', 'Nutrition', 'Mindset', 'Recovery', 'Discipline'];

const MarqueeStrip = () => {
    return (
        <section className='overflow-hidden border-b-2 border-foreground bg-foreground text-background'>
            <div className='flex w-max animate-marquee'>
                {[0, 1].map((copy) => (
                    <ul key={copy} className='flex shrink-0 items-center' aria-hidden={copy === 1}>
                        {words.map((w) => (
                            <li key={w} className='flex items-center gap-7 py-4 pl-7'>
                                <span className='font-display text-2xl font-black uppercase tracking-tight'>{w}</span>
                                <span className='size-2.5 shrink-0 bg-brand' />
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </section>
    );
};

export default MarqueeStrip;
