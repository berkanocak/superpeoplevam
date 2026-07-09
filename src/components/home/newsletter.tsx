import { Input } from '@/registry/new-york-v4/ui/input';

const Newsletter = () => {
    return (
        <section className='border-b-2 border-foreground bg-foreground text-background'>
            <div className='container-x grid items-center gap-8 py-16 md:grid-cols-2 md:py-20'>
                <div>
                    <p className='mono-label text-brand'>[ 07 / DISPATCH ]</p>
                    <h2 className='mt-5 font-display text-[clamp(2.2rem,5vw,4rem)] font-black uppercase leading-[0.9]'>
                        One useful tip. Every week.
                    </h2>
                    <p className='mt-4 max-w-md text-background/70'>
                        Training, nutrition and mindset. No spam. Unsubscribe anytime.
                    </p>
                </div>
                <form className='flex flex-col gap-px border-2 border-background bg-background sm:flex-row'>
                    <Input
                        type='email'
                        required
                        placeholder='you@email.com'
                        className='h-14 rounded-none border-0 bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-0'
                    />
                    <button
                        type='submit'
                        className='h-14 shrink-0 bg-brand px-8 font-display text-sm font-black uppercase tracking-wide text-brand-foreground transition-colors hover:bg-foreground hover:text-background'>
                        Subscribe
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Newsletter;
