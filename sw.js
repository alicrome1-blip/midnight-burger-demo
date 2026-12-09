/* Service worker بسيط: يحفظ الصفحة والأصول للعرض دون اتصال. ارفع CACHE_VERSION مع كل نشر. لا يُسجَّل على localhost/file:. */
const CACHE_VERSION = 'midnight-demo-v2';
const CORE = ['./', 'index.html', 'assets/css/site.css', 'assets/js/clock.js', 'assets/js/menu.js', 'assets/js/main.js', 'assets/js/motion.js', 'assets/vendor/gsap.min.js', 'assets/vendor/ScrollTrigger.min.js', 'data/menu-data.js', 'data/links.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') { // الشبكة أولاً حتى لا تبقى نسخة قديمة
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE_VERSION).then(c => c.put(r, cp)); return res; }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE_VERSION).then(c => c.put(r, cp)); return res; })));
});
