import { redirect } from 'next/navigation';

import type { Metadata } from 'next';

import { auth } from '@/auth';
import LoginForm from '@/components/auth/login-form';

export const metadata: Metadata = { title: 'Log in' };

const LoginPage = async () => {
    const session = await auth();
    if (session?.user) redirect('/account');

    return (
        <div className='flex min-h-[calc(100vh-7.5rem)] items-center justify-center px-5 py-16'>
            <div className='w-full max-w-md border-2 border-foreground bg-card'>
                {/* Telemetri başlığı */}
                <div className='flex items-center justify-between border-b-2 border-foreground bg-foreground px-5 py-2.5 mono-label text-background'>
                    <span>ACCESS / TERMINAL</span>
                    <span className='flex items-center gap-2'>
                        <span className='size-2 bg-brand' /> SECURE
                    </span>
                </div>
                <div className='p-8'>
                    <p className='mono-label text-muted-foreground'>[ AUTH 01 ]</p>
                    <h1 className='mt-3 font-display text-4xl font-black uppercase leading-none'>Welcome back</h1>
                    <p className='mt-3 text-sm text-muted-foreground'>Log in to continue your training.</p>
                    <LoginForm />
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
