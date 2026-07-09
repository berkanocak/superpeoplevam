// Geçici içerik (placeholder). Gerçek içerik / CMS / DB gelince burası beslenecek.
// Kapak görselleri picsum placeholder; Vincent'ın gerçek fotoğrafları gelince /public altına alınacak.

export type Ebook = {
    slug: string;
    title: string;
    subtitle: string;
    price: number; // USD
    pages: number;
    tag: string;
    accent: string; // tailwind gradient sınıfları (kapak placeholder)
    description: string;
    highlights: string[];
};

export type Block =
    | { type: 'p'; text: string }
    | { type: 'h2'; text: string }
    | { type: 'quote'; text: string; cite?: string }
    | { type: 'list'; items: string[] };

export type Post = {
    slug: string;
    title: string;
    excerpt: string;
    category: 'Nutrition' | 'Training' | 'Lifestyle' | 'Mindset';
    readingTime: string;
    date: string;
    coverSeed: string;
    author: { name: string; role: string };
    featured?: boolean;
    body: Block[];
};

export type Plan = {
    name: string;
    price: string;
    cadence: string;
    description: string;
    features: string[];
    highlighted?: boolean;
};

const vincent = { name: 'Vincent', role: 'Coach & Founder' };

export const categories = ['All', 'Training', 'Nutrition', 'Lifestyle', 'Mindset'] as const;

export const ebooks: Ebook[] = [
    {
        slug: 'the-superhuman-protocol',
        title: 'The Superhuman Protocol',
        subtitle: 'A 12-week blueprint to rebuild strength, energy and focus.',
        price: 29,
        pages: 184,
        tag: 'Flagship',
        accent: 'bg-[#e61919] text-white',
        description:
            'The Superhuman Protocol is a complete 12-week system that takes you from wherever you are now to visibly stronger, leaner and more energetic. No guesswork, no fluff. Just a clear week-by-week plan you can follow at home or in the gym.',
        highlights: [
            'Full 12-week training plan with progressions',
            'Simple nutrition framework that fits real life',
            'Mobility and recovery routines included',
            'Printable workout logs and checklists'
        ]
    },
    {
        slug: 'eat-to-perform',
        title: 'Eat to Perform',
        subtitle: 'Simple, science-backed nutrition for real people.',
        price: 19,
        pages: 142,
        tag: 'Nutrition',
        accent: 'bg-foreground text-background',
        description:
            'Stop second-guessing your diet. Eat to Perform breaks nutrition down into a handful of rules that actually work, with sample meals, shopping lists and a flexible approach you can stick to for life.',
        highlights: [
            'How much protein, carbs and fat you really need',
            '30 fast, high-protein meal ideas',
            'Eating out and travel without losing progress',
            'A weekly shopping list template'
        ]
    },
    {
        slug: 'mobility-reset',
        title: 'The Mobility Reset',
        subtitle: 'Move pain-free in 15 minutes a day.',
        price: 15,
        pages: 96,
        tag: 'Recovery',
        accent: 'bg-[#e61919] text-white',
        description:
            'Tight hips, stiff back, sore shoulders? The Mobility Reset is a 15-minute daily routine that undoes the damage of sitting all day and helps you move and feel better fast.',
        highlights: [
            'A follow-along 15-minute daily flow',
            'Targeted fixes for hips, back and shoulders',
            'No equipment needed',
            'Beginner to advanced variations'
        ]
    },
    {
        slug: 'mind-of-an-athlete',
        title: 'Mind of an Athlete',
        subtitle: 'Discipline, habits and the mental game of fitness.',
        price: 24,
        pages: 168,
        tag: 'Mindset',
        accent: 'bg-foreground text-background',
        description:
            'Motivation runs out. Systems do not. Mind of an Athlete shows you how to build the discipline, habits and mindset that keep you training long after the initial excitement fades.',
        highlights: [
            'Build habits that survive busy weeks',
            'Beat the all-or-nothing mindset',
            'Stay consistent when motivation drops',
            'Daily mental routines of high performers'
        ]
    }
];

export const getEbook = (slug: string) => ebooks.find((e) => e.slug === slug);

// === VIDEO PROGRAMLARI (Faz 4) ===

export type Lesson = {
    id: string;
    title: string;
    duration: string;
    free?: boolean; // önizleme dersi
    bunnyId?: string; // Bunny Stream video GUID (prod). Yoksa demo oynatıcı.
};

export type Program = {
    slug: string;
    title: string;
    subtitle: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    weeks: number;
    coverSeed: string;
    accent: string;
    description: string;
    lessons: Lesson[];
};

export const programs: Program[] = [
    {
        slug: 'foundations-of-strength',
        title: 'Foundations of Strength',
        subtitle: 'Build a solid base with the core barbell and bodyweight lifts.',
        level: 'Beginner',
        weeks: 8,
        coverSeed: 'superpeople-strength-gym',
        accent: 'bg-[#e61919] text-white',
        description:
            'A complete 8-week introduction to strength training. Learn the main lifts with perfect form, build confidence under the bar, and lay the foundation for everything that comes next.',
        lessons: [
            { id: 'l1', title: 'Welcome & how this works', duration: '4:12', free: true },
            { id: 'l2', title: 'The squat, step by step', duration: '12:48', free: true },
            { id: 'l3', title: 'Hinge & deadlift basics', duration: '14:20' },
            { id: 'l4', title: 'Pressing: bench & overhead', duration: '11:05' },
            { id: 'l5', title: 'Putting your week together', duration: '9:37' }
        ]
    },
    {
        slug: 'lean-conditioning',
        title: 'Lean Conditioning',
        subtitle: 'Burn fat and build engine with short, brutal sessions.',
        level: 'Intermediate',
        weeks: 6,
        coverSeed: 'superpeople-conditioning-sweat',
        accent: 'bg-foreground text-background',
        description:
            'Six weeks of efficient conditioning you can do in 30 minutes. Intervals, circuits and finishers that strip fat while keeping the strength you have built.',
        lessons: [
            { id: 'l1', title: 'Conditioning, done right', duration: '5:50', free: true },
            { id: 'l2', title: 'Interval engine builder', duration: '18:22' },
            { id: 'l3', title: 'Full-body circuit A', duration: '21:10' },
            { id: 'l4', title: 'The 10-minute finisher', duration: '10:00' }
        ]
    },
    {
        slug: 'mobility-daily',
        title: 'Daily Mobility',
        subtitle: 'Move better and kill stiffness in 15 minutes a day.',
        level: 'Beginner',
        weeks: 4,
        coverSeed: 'superpeople-mobility-stretch',
        accent: 'bg-[#e61919] text-white',
        description:
            'A follow-along mobility routine for people who sit too much. Loosen tight hips, backs and shoulders and feel better every single day.',
        lessons: [
            { id: 'l1', title: 'Why mobility matters', duration: '3:40', free: true },
            { id: 'l2', title: 'Hips & lower back flow', duration: '15:00' },
            { id: 'l3', title: 'Shoulders & neck reset', duration: '13:25' }
        ]
    }
];

export const getProgram = (slug: string) => programs.find((p) => p.slug === slug);

export const posts: Post[] = [
    {
        slug: 'protein-myths',
        title: '5 protein myths that are holding you back',
        excerpt: 'How much do you really need, when to eat it, and why most advice online is wrong.',
        category: 'Nutrition',
        readingTime: '6 min read',
        date: 'Jun 18, 2026',
        coverSeed: 'superpeople-protein-kitchen',
        author: vincent,
        featured: true,
        body: [
            {
                type: 'p',
                text: 'Protein is the most talked-about nutrient in fitness, and also the most misunderstood. Walk into any gym and you will hear five different rules, most of them wrong. Let us clear up the biggest myths so you can stop worrying and start eating with confidence.'
            },
            { type: 'h2', text: 'Myth 1: You need a shake right after training' },
            {
                type: 'p',
                text: 'The famous anabolic window is much wider than people think. What matters far more is your total protein across the whole day, not whether you drank a shake in the first thirty minutes. If you train fasted, a meal within a couple of hours is perfectly fine.'
            },
            { type: 'h2', text: 'Myth 2: More protein always means more muscle' },
            {
                type: 'p',
                text: 'Past a certain point, extra protein is simply used for energy or stored. For most people, somewhere between 1.6 and 2.2 grams per kilogram of bodyweight covers everything you need to build muscle. Eating triple that does not triple your results.'
            },
            {
                type: 'list',
                items: [
                    'Spread protein across 3 to 4 meals for best absorption.',
                    'Aim for a palm-sized portion of a protein source per meal.',
                    'Whole foods first, supplements only to fill the gaps.'
                ]
            },
            { type: 'h2', text: 'Myth 3: Plant protein cannot build muscle' },
            {
                type: 'p',
                text: 'Plant sources can absolutely build muscle when you eat enough total protein and vary your sources. Beans, lentils, tofu, and a quality plant blend will get you there. You may simply need slightly larger portions.'
            },
            {
                type: 'quote',
                text: 'Consistency with the basics beats perfection with the details. Get your total protein right first, then worry about timing.',
                cite: 'Vincent'
            },
            { type: 'h2', text: 'The takeaway' },
            {
                type: 'p',
                text: 'Hit a sensible daily target, spread it across your meals, and pick sources you actually enjoy. That is 90 percent of the game. The rest is noise designed to sell you supplements.'
            }
        ]
    },
    {
        slug: 'train-less-grow-more',
        title: 'Train less, grow more: the case for recovery',
        excerpt: 'Why your rest days might be the most important part of your program.',
        category: 'Training',
        readingTime: '8 min read',
        date: 'Jun 10, 2026',
        coverSeed: 'superpeople-recovery-rest',
        author: vincent,
        featured: false,
        body: [
            {
                type: 'p',
                text: 'You do not grow in the gym. You grow in the hours and days after, while you sleep, eat, and rest. Training is the signal. Recovery is where the adaptation actually happens. Miss that and you are just accumulating fatigue.'
            },
            { type: 'h2', text: 'More is not better, better is better' },
            {
                type: 'p',
                text: 'Beginners often think the answer to slow progress is more sessions. Usually the opposite is true. Three or four focused sessions a week, fully recovered, beat six rushed ones where you are always tired and a little sore.'
            },
            {
                type: 'list',
                items: [
                    'Sleep is the single most powerful recovery tool you have.',
                    'A walk on rest days speeds recovery more than lying still.',
                    'If your strength is dropping week over week, you are under-recovered.'
                ]
            },
            { type: 'h2', text: 'How to know you need a rest day' },
            {
                type: 'p',
                text: 'Watch for three signs: your usual weights feel heavier than they should, your motivation drops for several days in a row, and your sleep gets worse. When two of those line up, take a day off. You will come back stronger, not weaker.'
            },
            {
                type: 'quote',
                text: 'Rest is not the reward for the work. Rest is part of the work.',
                cite: 'Vincent'
            },
            {
                type: 'p',
                text: 'Build recovery into your plan on purpose. Schedule it like you schedule your training, and your progress will stop stalling.'
            }
        ]
    },
    {
        slug: 'morning-routine',
        title: 'The 20-minute morning routine of high performers',
        excerpt: 'A repeatable system to win the first hour of your day, every day.',
        category: 'Lifestyle',
        readingTime: '5 min read',
        date: 'Jun 2, 2026',
        coverSeed: 'superpeople-morning-light',
        author: vincent,
        featured: false,
        body: [
            {
                type: 'p',
                text: 'How you start your morning sets the tone for everything that follows. You do not need an elaborate two-hour ritual. You need a short, repeatable sequence you can do even on your worst days.'
            },
            { type: 'h2', text: 'The 20-minute sequence' },
            {
                type: 'list',
                items: [
                    'Minutes 0 to 5: water and daylight. Hydrate and get your eyes on natural light.',
                    'Minutes 5 to 12: move. A short mobility flow or a brisk walk.',
                    'Minutes 12 to 17: plan. Write down the three things that actually matter today.',
                    'Minutes 17 to 20: breathe. Slow breathing to settle your nervous system.'
                ]
            },
            { type: 'h2', text: 'Why it works' },
            {
                type: 'p',
                text: 'Each piece is small enough that you cannot talk yourself out of it. Light and movement wake up your body, planning gives your day direction, and a few calm breaths keep you from starting the day already stressed.'
            },
            {
                type: 'quote',
                text: 'Win the first hour and the rest of the day tends to follow.',
                cite: 'Vincent'
            },
            {
                type: 'p',
                text: 'Start with just the first two steps tomorrow. Once that sticks, add the others. The goal is a routine you keep, not a perfect one you abandon in a week.'
            }
        ]
    }
];

export const plans: Plan[] = [
    {
        name: 'Starter',
        price: 'Free',
        cadence: '',
        description: 'Begin your journey with the essentials.',
        features: ['Weekly blog & newsletter', 'Free starter workouts', 'Community access']
    },
    {
        name: 'Membership',
        price: '$29',
        cadence: '/mo',
        description: 'Full library of videos, plans and e-books.',
        features: ['Full video training library', 'All e-books included', 'New programs every month', 'Cancel anytime'],
        highlighted: true
    },
    {
        name: '1-on-1 Coaching',
        price: '$199',
        cadence: '/mo',
        description: 'Personal training built around you, with Vincent.',
        features: ['Custom training & nutrition plan', 'Weekly video check-ins', 'Direct messaging', 'Everything in Membership']
    }
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const getRelated = (slug: string, limit = 2) => posts.filter((p) => p.slug !== slug).slice(0, limit);
