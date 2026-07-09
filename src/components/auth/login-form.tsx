'use client';

import { useActionState } from 'react';

import Link from 'next/link';

import { type AuthState, loginAction } from '@/lib/actions/auth';
import { Input } from '@/registry/new-york-v4/ui/input';

import { Loader2 } from 'lucide-react';

const LoginForm = () => {
    const [state, action, pending] = useActionState<AuthState, FormData>(loginAction, {});

    return (
        <form action={action} className='mt-8 space-y-5'>
            {state.error && (
                <p className='border-2 border-brand bg-brand-muted px-3 py-2 mono-label text-foreground'>
                    ! {state.error}
                </p>
            )}
            <div className='space-y-2'>
                <label htmlFor='email' className='mono-label block'>
                    Email
                </label>
                <Input
                    id='email'
                    name='email'
                    type='email'
                    placeholder='you@email.com'
                    required
                    autoComplete='email'
                    className='h-12 border-2 border-foreground'
                />
            </div>
            <div className='space-y-2'>
                <label htmlFor='password' className='mono-label block'>
                    Password
                </label>
                <Input
                    id='password'
                    name='password'
                    type='password'
                    placeholder='••••••••'
                    required
                    autoComplete='current-password'
                    className='h-12 border-2 border-foreground'
                />
            </div>
            <button
                type='submit'
                disabled={pending}
                className='flex w-full items-center justify-center gap-2 border-2 border-foreground bg-brand px-4 py-3.5 font-display text-sm font-black uppercase tracking-wide text-brand-foreground transition-colors hover:bg-foreground hover:text-background disabled:opacity-60'>
                {pending && <Loader2 className='size-4 animate-spin' />}
                {pending ? 'Authenticating...' : '[ Log in ]'}
            </button>
            <p className='text-center mono-label text-muted-foreground'>
                No account?{' '}
                <Link href='/signup' className='text-brand hover:underline'>
                    Join now &gt;
                </Link>
            </p>
        </form>
    );
};

export default LoginForm;
