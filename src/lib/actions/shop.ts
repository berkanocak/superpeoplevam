'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import { auth } from '@/auth';
import { getEbook } from '@/lib/data/content';
import { addPurchase, hasPurchased } from '@/lib/data/purchases';
import { isStripeEnabled, stripe } from '@/lib/stripe';

const getOrigin = async () => {
    const h = await headers();
    const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000';
    const proto = h.get('x-forwarded-proto') ?? 'http';

    return `${proto}://${host}`;
};

export const purchaseAction = async (formData: FormData): Promise<void> => {
    const slug = String(formData.get('slug') ?? '');

    const session = await auth();
    if (!session?.user) redirect(`/login?callbackUrl=/ebooks/${slug}`);

    const ebook = getEbook(slug);
    if (!ebook) redirect('/ebooks');

    const userId = session.user.id;

    if (await hasPurchased(userId, slug)) redirect('/account/library');

    // Gerçek ödeme: Stripe anahtarı varsa Checkout oturumu aç.
    if (isStripeEnabled && stripe) {
        const origin = await getOrigin();
        const checkout = await stripe.checkout.sessions.create({
            mode: 'payment',
            line_items: [
                {
                    quantity: 1,
                    price_data: {
                        currency: 'usd',
                        unit_amount: ebook.price * 100,
                        product_data: { name: ebook.title, description: ebook.subtitle }
                    }
                }
            ],
            metadata: { userId, ebookSlug: slug },
            success_url: `${origin}/ebooks/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/ebooks/${slug}`
        });

        redirect(checkout.url!);
    }

    // Demo modu (anahtar yok): satın almayı doğrudan kaydet.
    await addPurchase(userId, slug);
    redirect('/account/library?purchased=1');
};
