/* نط الكلب — service worker: يجعل اللعبة تعمل بلا إنترنت (الوضع المحلي) */
const CACHE = 'abujanan-v25';
const PRECACHE = [
  './',
  'index.html',
  'manifest.webmanifest',
  'assets/ui/ui.css',
  'assets/ui/ui.js',
  'assets/ui/net.js',
  'assets/ui/play.js',
  'assets/ui/table.js',
  'assets/ui/table.css',
  'assets/ui/riddles.js',
  'assets/ui/more.js',
  'assets/ui/more.css',
  'assets/tb/cards.webp',
  'assets/tb/solo.webp',
  'assets/tb/tiles.webp',
  'assets/tb/host.webp',
  'assets/tb/fifty.webp',
  'assets/ui/font-ar.woff2',
  'assets/ui/font-la.woff2',
  'assets/ui/nut.webp',
  'assets/ui/sija.webp',
  'assets/ui/seega.webp',
  'assets/ui/wbjn.webp',
  'assets/ui/kz.webp',
  'assets/ui/mn.webp',
  'assets/ui/ludo.webp',
  'assets/ui/snake.webp',
  'assets/ui/domino.webp',
  'assets/ui/hareeg.webp',
  'assets/ui/marfain.webp',
  'assets/ui/gh.webp',
  'assets/ui/solo.webp',
  'assets/ui/gl.webp',
  'assets/bushra-logo.png',
  'assets/favicon.png',
  'assets/icon-192.png',
  'assets/icon-512.png',
  'assets/icon-maskable-512.png',
  'assets/sand.jpg',
  'assets/music.mp3',
  'assets/net-supabase.mjs',
  'assets/three.mjs',
  'assets/board3d.mjs',
  'assets/dog-star.png',
  'assets/dog-spiral.png',
  'assets/dog-diamond.png',
  'assets/dog-circle.png',
  'assets/dog-wave.png',
  'assets/dog-square.png',
  'assets/snd/p1.wav',
  'assets/snd/p2.wav',
  'assets/snd/p3.wav',
  'assets/snd/o1.wav',
  'assets/snd/o2.wav',
  'assets/snd/o3.wav',
  'assets/snd/die.wav',
  'assets/mino/1.jpg',
  'assets/mino/2.jpg',
  'assets/mino/3.jpg',
  'assets/mino/4.jpg',
  'assets/mino/5.jpg',
  'assets/mino/6.jpg',
  'assets/mino/7.jpg',
  'assets/mino/8.jpg',
  'assets/mino/9.jpg',
  'assets/mino/10.jpg',
  'assets/mino/11.jpg',
  'assets/mino/12.jpg',
  'assets/mino/13.jpg',
  'assets/mino/14.jpg',
  'assets/mino/15.jpg',
  'assets/mino/16.jpg',
  'assets/mino/17.jpg',
  'assets/mino/18.jpg',
  'assets/mino/19.jpg',
  'assets/mino/20.jpg',
  'assets/mino/21.jpg',
  'assets/mino/22.jpg',
  'assets/mino/23.jpg',
  'assets/mino/24.jpg',
  'assets/mino/25.jpg',
  'assets/mino/26.jpg',
  'assets/mino/27.jpg',
  'assets/mino/28.jpg',
  'assets/mino/29.jpg',
  'assets/mino/30.jpg',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if(url.origin !== location.origin) return;   // PeerJS/CDN: شبكة مباشرة دائماً
  if(e.request.method !== 'GET') return;

  // صفحة اللعبة نفسها: الشبكة أولاً حتى يصل أي تحديث فور نشره،
  // ومع انقطاع الإنترنت نرجع إلى النسخة المحفوظة فتعمل اللعبة بلا اتصال.
  const isPage = e.request.mode === 'navigate' ||
                 url.pathname.endsWith('/') ||
                 url.pathname.endsWith('/index.html');
  if(isPage){
    e.respondWith(
      fetch(e.request).then(res => {
        if(res && res.ok){
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put('index.html', copy));
        }
        return res;
      }).catch(() => caches.match('index.html', {ignoreSearch:true})
                     .then(hit => hit || caches.match(e.request, {ignoreSearch:true})))
    );
    return;
  }

  // باقي الملفات (صور وأصوات وخطوط): الذاكرة أولاً لأنها لا تتغيّر إلا مع الإصدار.
  e.respondWith(
    caches.match(e.request, {ignoreSearch:true}).then(hit => hit ||
      fetch(e.request).then(res => {
        if(res.ok){
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      })
    )
  );
});
