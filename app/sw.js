/* Vexel Web service worker: keeps the whole app in the browser so it opens and runs with no internet.
   Generated at build time: the cache name and file list below are filled in by vite.config.ts. */
const CACHE = 'vexel-web-0.3.26-7a2b8d475b';
const ASSETS = ["./","./index.html","./apple-touch-icon.png","./assets/EULA-DTW5hzKd.js","./assets/Highlights-c9EWJxBC.js","./assets/NOTICES-WEB-BS_VjAdl.js","./assets/archivo-black-latin-400-normal-BTVu2TQR.woff2","./assets/archivo-black-latin-400-normal-HW9MwEcM.woff","./assets/archivo-black-latin-ext-400-normal--j5WRK12.woff","./assets/archivo-black-latin-ext-400-normal-DQAASfvW.woff2","./assets/archivo-latin-400-normal-Bl602Mgc.woff","./assets/archivo-latin-400-normal-C81ewxNO.woff2","./assets/archivo-latin-600-normal-3BBy0ZsW.woff2","./assets/archivo-latin-600-normal-DwYieO8P.woff","./assets/archivo-latin-700-normal-D9cHMWGj.woff2","./assets/archivo-latin-700-normal-lT5TFe7H.woff","./assets/archivo-latin-ext-400-normal-B5tPZzqW.woff2","./assets/archivo-latin-ext-400-normal-DrmqtLj6.woff","./assets/archivo-latin-ext-700-normal-CgyfnKjw.woff","./assets/archivo-latin-ext-700-normal-DD_nkw6b.woff2","./assets/csv-DuRIujWx.js","./assets/index-BFwxv9ZJ.css","./assets/index-DBl_LxR_.js","./assets/jsQR-CqUTHBMp.js","./assets/print-C_euKmAO.js","./assets/report-BxUUlNWX.js","./assets/tauri-stub-ChMuCyMX.js","./assets/worker-c79xu7XF.js","./assets/xlsx-CvmReTta.js","./assets/zip-DpVAJ4Nf.js","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./manifest.webmanifest"];

self.addEventListener('install', (event) => {
  // Download every file of this version before it can take over.
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith('vexel-web-') && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});

// The page asks to switch to the new version only when the host clicks Reload.
self.addEventListener('message', (event) => { if (event.data === 'skip-waiting') self.skipWaiting(); });

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    // Any page of the app (including #/display) is index.html: cache first, so it opens offline instantly.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match('./index.html')) || (await cache.match('./')) || fetch(req);
    })());
    return;
  }
  event.respondWith(caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true })).then((hit) => hit || fetch(req)));
});
