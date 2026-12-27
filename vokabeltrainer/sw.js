// Legt die ganze App auf dem Gerät ab, damit sie ohne Internet startet.
const PREFIX = 'vokabeltrainer-', CACHE = PREFIX + '378eac15499c', FILES = ["./","./app.js","./icon-192.png","./icon-512.png","./manifest.webmanifest","./style.css"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
// Nur eigene alte Stände löschen: Unter derselben Adresse können andere Apps liegen.
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))));
self.addEventListener('message', (e) => { if (e.data === 'activate') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then((c) => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
