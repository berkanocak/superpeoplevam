import NextAuth from 'next-auth';

import { authConfig } from '@/auth.config';

// Edge-güvenli config ile oturum kontrolü; /account korunur (authorized callback).
export default NextAuth(authConfig).auth;

export const config = {
    matcher: ['/account/:path*']
};
