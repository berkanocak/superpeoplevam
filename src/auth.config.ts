import type { NextAuthConfig } from 'next-auth';

/**
 * Edge-güvenli Auth.js yapılandırması (Node-only import içermez).
 * middleware.ts bunu kullanır; bcrypt/fs gibi Node bağımlılıkları auth.ts'te kalır.
 */
export const authConfig = {
    pages: {
        signIn: '/login'
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = Boolean(auth?.user);
            const isProtected = nextUrl.pathname.startsWith('/account');

            if (isProtected) return isLoggedIn;

            return true;
        },
        jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.name = user.name;
            }

            return token;
        },
        session({ session, token }) {
            if (token.id && session.user) {
                session.user.id = token.id as string;
            }

            return session;
        }
    },
    providers: []
} satisfies NextAuthConfig;
