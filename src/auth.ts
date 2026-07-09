import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';

import { authConfig } from '@/auth.config';
import { verifyCredentials } from '@/lib/data/users';

export const { handlers, auth, signIn, signOut } = NextAuth({
    ...authConfig,
    session: { strategy: 'jwt' },
    providers: [
        Credentials({
            credentials: {
                email: { label: 'Email', type: 'email' },
                password: { label: 'Password', type: 'password' }
            },
            authorize: async (credentials) => {
                const email = typeof credentials?.email === 'string' ? credentials.email : '';
                const password = typeof credentials?.password === 'string' ? credentials.password : '';

                if (!email || password.length < 6) return null;

                const user = await verifyCredentials(email, password);
                if (!user) return null;

                return { id: user.id, name: user.name, email: user.email };
            }
        })
    ]
});
