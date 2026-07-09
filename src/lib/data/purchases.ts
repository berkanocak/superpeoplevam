import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

/**
 * GEÇİCİ satın alma deposu (yerel JSON). users.ts ile aynı kalıp.
 * Prod'da bu dosyanın gövdesi Postgres/Supabase ile değişecek; imzalar sabit kalacak.
 */

export type Purchase = {
    userId: string;
    ebookSlug: string;
    purchasedAt: string;
};

const DATA_DIR = path.join(process.cwd(), '.data');
const DATA_FILE = path.join(DATA_DIR, 'purchases.json');

const readAll = async (): Promise<Purchase[]> => {
    try {
        return JSON.parse(await readFile(DATA_FILE, 'utf8')) as Purchase[];
    } catch {
        return [];
    }
};

const writeAll = async (rows: Purchase[]): Promise<void> => {
    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(DATA_FILE, JSON.stringify(rows, null, 2), 'utf8');
};

export const hasPurchased = async (userId: string, ebookSlug: string): Promise<boolean> => {
    const rows = await readAll();

    return rows.some((r) => r.userId === userId && r.ebookSlug === ebookSlug);
};

export const getPurchasedSlugs = async (userId: string): Promise<string[]> => {
    const rows = await readAll();

    return rows.filter((r) => r.userId === userId).map((r) => r.ebookSlug);
};

export const addPurchase = async (userId: string, ebookSlug: string): Promise<void> => {
    if (await hasPurchased(userId, ebookSlug)) return;

    const rows = await readAll();
    rows.push({ userId, ebookSlug, purchasedAt: new Date().toISOString() });
    await writeAll(rows);
};
