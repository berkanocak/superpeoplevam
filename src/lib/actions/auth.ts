'use server';

import { AuthError } from 'next-auth';

import { signIn, signOut } from '@/auth';
import { createUser } from '@/lib/data/users';

export type AuthState = { error?: string };

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export const signupAction = async (_prev: AuthState, formData: FormData): Promise<AuthState> => {
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const password = String(formData.get('password') ?? '');

    if (!name) return { error: 'Please enter your name.' };
    if (!isValidEmail(email)) return { error: 'Please enter a valid email address.' };
    if (password.length < 6) return { error: 'Password must be at least 6 characters.' };

    try {
        await createUser({ name, email, password });
    } catch (e) {
        if (e instanceof Error && e.message === 'EMAIL_TAKEN') {
            return { error: 'This email is already registered. Try logging in.' };
        }

        return { error: 'Something went wrong. Please try again.' };
    }

    // Kayıt başarılı: otomatik giriş yap ve hesap sayfasına yönlendir.
    // signIn başarıda bir redirect fırlatır; bunu yakalamadan geçirmeliyiz.
    await signIn('credentials', { email, password, redirectTo: '/account' });

    return {};
};

export const logoutAction = async (): Promise<void> => {
    await signOut({ redirectTo: '/' });
};

export const loginAction = async (_prev: AuthState, formData: FormData): Promise<AuthState> => {
    const email = String(formData.get('email') ?? '').trim();
    const password = String(formData.get('password') ?? '');

    if (!isValidEmail(email) || password.length < 1) {
        return { error: 'Please enter your email and password.' };
    }

    try {
        await signIn('credentials', { email, password, redirectTo: '/account' });
    } catch (e) {
        if (e instanceof AuthError) {
            return { error: 'Invalid email or password.' };
        }

        // redirect hatasını (NEXT_REDIRECT) yukarı geçir.
        throw e;
    }

    return {};
};
