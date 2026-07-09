import Stripe from 'stripe';

/**
 * Stripe yalnızca STRIPE_SECRET_KEY tanımlıysa etkinleşir.
 * Anahtar yokken (yerel geliştirme) mağaza "demo modu"nda çalışır:
 * ödeme ekranı yerine satın alma doğrudan kaydedilir. Vincent'ın canlı anahtarları
 * .env.local'e eklenince otomatik olarak gerçek Stripe Checkout'a geçer.
 */

const secret = process.env.STRIPE_SECRET_KEY;

export const isStripeEnabled = Boolean(secret);

export const stripe = secret ? new Stripe(secret) : null;
