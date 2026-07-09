/**
 * Bunny Stream entegrasyonu.
 * BUNNY_LIBRARY_ID tanımlıysa gerçek korumalı embed kullanılır; yoksa yerel geliştirmede
 * çalışan bir DEMO örnek video oynatılır. Vincent'ın Bunny kütüphane bilgisi .env.local'e
 * eklenince ve derslere bunnyId atanınca otomatik gerçek videolara geçer.
 *
 * Prod notu: özel/korumalı videolar için Bunny "token authentication" imzalı URL önerilir;
 * bu, deploy aşamasında eklenecek.
 */

const libraryId = process.env.BUNNY_LIBRARY_ID;

export const isBunnyEnabled = Boolean(libraryId);

export const bunnyEmbedUrl = (videoId: string) =>
    `https://iframe.mediadelivery.net/embed/${libraryId}/${videoId}?autoplay=false&preload=false`;

// Demo modu için herkese açık örnek videolar (Google sample bucket).
const demoVideos = [
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
];

export const demoVideoFor = (key: string) => {
    let h = 0;
    for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;

    return demoVideos[h % demoVideos.length];
};
