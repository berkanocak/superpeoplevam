import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import bcrypt from 'bcryptjs';

/**
 * GEÇİCİ kullanıcı deposu (yerel JSON dosyası).
 * Yalnızca geliştirme/yerel kullanım içindir. Vincent'ın sunucusunda (Faz: deploy)
 * bu dosyanın gövdesi Postgres/Supabase sorgularıyla değiştirilecek; dışa açılan
 * fonksiyon imzaları (getUserByEmail, createUser, verifyCredentials) aynı kalacak,
 * böylece üst katmanlar (Auth.js, server actions) hiç değişmeyecek.
 */

export type User = {
    id: string;
    name: string;
    email: string;
    passwordHash: string;
    createdAt: string;
};

export type PublicUser = Omit<User, 'passwordHash'>;

const DATA_DIR = path.join(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'users.json');

const readAll = async (): Promise<User[]> => {
    try {
        const raw = await readFile(DATA_FILE, 'utf8');

        return JSON.parse(raw) as User[];
    } catch {
        return [];
    }
};

const writeAll = async (users: User[]): Promise<void> => {
    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(DATA_FILE, JSON.stringify(users, null, 2), 'utf8');
};

const toPublic = (user: User): PublicUser => {
    const { passwordHash, ...rest } = user;

    return rest;
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
    const users = await readAll();

    return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null;
};

export const createUser = async ({
    name,
    email,
    password
}: {
    name: string;
    email: string;
    password: string;
}): Promise<PublicUser> => {
    const existing = await getUserByEmail(email);
    if (existing) throw new Error('EMAIL_TAKEN');

    const user: User = {
        id: randomUUID(),
        name: name.trim(),
        email: email.trim().toLowerCase(),
        passwordHash: await bcrypt.hash(password, 10),
        createdAt: new Date().toISOString()
    };

    const users = await readAll();
    users.push(user);
    await writeAll(users);

    return toPublic(user);
};

export const verifyCredentials = async (email: string, password: string): Promise<PublicUser | null> => {
    const user = await getUserByEmail(email);
    if (!user) return null;

    const ok = await bcrypt.compare(password, user.passwordHash);

    return ok ? toPublic(user) : null;
};
