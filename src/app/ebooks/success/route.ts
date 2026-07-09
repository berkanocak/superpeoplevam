import { NextResponse } from 'next/server';

import { auth } from '@/auth';
import { addPurchase } from '@/lib/data/purchases';
import { isStripeEnabled, stripe } from '@/lib/stripe';

/**
 * Stripe Checkout sonrası dönüş. Ödeme gerçekten alındıysa satın almayı kaydeder.
 * (Üretimde ek olarak webhook ile de doğrulanması önerilir.)
 */
export const GET = async (request: Request) => {
    const url = new URL(request.url);
    const sessionId = url.searchParams.get('session_id');
    const origin = url.origin;

    const session = await auth();
    if (!session?.user) return NextResponse.redirect(`${origin}/login`);

    if (isStripeEnabled && stripe && sessionId) {
        const checkout = await stripe.checkout.sessions.retrieve(sessionId);
        const slug = checkout.metadata?.ebookSlug;

        if (checkout.payment_status === 'paid' && slug && checkout.metadata?.userId === session.user.id) {
            await addPurchase(session.user.id, slug);
        }
    }

    return NextResponse.redirect(`${origin}/account/library?purchased=1`);
};
