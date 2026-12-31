const V = 'mischbank-db4c7c832f';
const FILES = ['./','manifest.webmanifest','fonts/bricolage-400.woff','fonts/bricolage-700.woff','fonts/plexmono-400.woff','fonts/plexmono-700.woff','apple-touch-icon.png','favicon.ico','icons/icon-192.png','icons/icon-512.png','lib/pdf.min.js','lib/pdf.worker.min.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, {cache:'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('mischbank-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
 const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
 e.respondWith(caches.open(V).then(async c => (await c.match(e.request.mode === 'navigate' ? './' : e.request, {ignoreSearch:true})) || fetch(e.request)));
});
