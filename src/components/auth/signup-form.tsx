'use client';

import { useActionState } from 'react';

import Link from 'next/link';

import { type AuthState, signupAction } from '@/lib/actions/auth';
import { Input } from '@/registry/new-york-v4/ui/input';

import { Loader2 } from 'lucide-react';

const SignupForm = () => {
    const [state, action, pending] = useActionState<AuthState, FormData>(signupAction, {});

    return (
        <form action={action} className='mt-8 space-y-5'>
            {state.error && (
                <p className='border-2 border-brand bg-brand-muted px-3 py-2 mono-label text-foreground'>
                    ! {state.error}
                </p>
            )}
            <div className='space-y-2'>
                <label htmlFor='name' className='mono-label block'>
                    Name
                </label>
                <Input
                    id='name'
                    name='name'
                    placeholder='Your name'
                    required
                    autoComplete='name'
                    className='h-12 border-2 border-foreground'
                />
            </div>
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
                    placeholder='At least 6 characters'
                    required
                    minLength={6}
                    autoComplete='new-password'
                    className='h-12 border-2 border-foreground'
                />
            </div>
            <button
                type='submit'
                disabled={pending}
                className='flex w-full items-center justify-center gap-2 border-2 border-foreground bg-brand px-4 py-3.5 font-display text-sm font-black uppercase tracking-wide text-brand-foreground transition-colors hover:bg-foreground hover:text-background disabled:opacity-60'>
                {pending && <Loader2 className='size-4 animate-spin' />}
                {pending ? 'Creating...' : '[ Create account ]'}
            </button>
            <p className='text-center mono-label text-muted-foreground'>
                Already a member?{' '}
                <Link href='/login' className='text-brand hover:underline'>
                    Log in &gt;
                </Link>
            </p>
        </form>
    );
};

export default SignupForm;
