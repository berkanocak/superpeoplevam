import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { NextResponse } from 'next/server';

import { auth } from '@/auth';
import { getEbook } from '@/lib/data/content';
import { hasPurchased } from '@/lib/data/purchases';

/**
 * Korumalı e-kitap indirme. Dosyalar public dışındaki /private klasöründe durur,
 * yani sadece bu rota üzerinden, oturum + satın alma kontrolünden geçerek indirilebilir.
 * Şu an herkes için tek placeholder PDF; gerçek dosyalar /private/ebooks altına eklenince
 * dosya adını slug'a göre seçecek şekilde tek satır değişir.
 */
export const GET = async (_request: Request, { params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;

    const session = await auth();
    if (!session?.user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const ebook = getEbook(slug);
    if (!ebook) {
        return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    if (!(await hasPurchased(session.user.id, slug))) {
        return NextResponse.json({ error: 'You do not own this e-book' }, { status: 403 });
    }

    // Gerçek dosya gelince: path.join(... , `${slug}.pdf`)
    const filePath = path.join(process.cwd(), 'private', 'ebooks', 'sample.pdf');
    const file = await readFile(filePath);
    const fileName = `${ebook.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.pdf`;

    return new NextResponse(new Uint8Array(file), {
        headers: {
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename="${fileName}"`,
            'Cache-Control': 'private, no-store'
        }
    });
};
