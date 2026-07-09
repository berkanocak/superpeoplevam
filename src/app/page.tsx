import BlogPreview from '@/components/home/blog-preview';
import Coach from '@/components/home/coach';
import Faq from '@/components/home/faq';
import FeaturedEbooks from '@/components/home/featured-ebooks';
import Hero from '@/components/home/hero';
import HowItWorks from '@/components/home/how-it-works';
import Manifesto from '@/components/home/manifesto';
import MarqueeStrip from '@/components/home/marquee-strip';
import Membership from '@/components/home/membership';
import Newsletter from '@/components/home/newsletter';
import Offerings from '@/components/home/offerings';

const Page = () => {
    return (
        <>
            <Hero />
            <MarqueeStrip />
            <HowItWorks />
            <Offerings />
            <FeaturedEbooks />
            <Coach />
            <Manifesto />
            <Membership />
            <Faq />
            <BlogPreview />
            <Newsletter />
        </>
    );
};

export default Page;
