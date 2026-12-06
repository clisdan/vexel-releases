/* Vexel Web service worker: keeps the whole app in the browser so it opens and runs with no internet.
   Generated at build time: the cache name and file list below are filled in by vite.config.ts. */
const CACHE = 'vexel-web-0.3.39-256b2aa58c';
const ASSETS = ["./","./index.html","./apple-touch-icon.png","./assets/EULA-DTW5hzKd.js","./assets/Highlights-DSBAR6w2.js","./assets/NOTICES-WEB-DmvwUUyV.js","./assets/archivo-black-latin-400-normal-BTVu2TQR.woff2","./assets/archivo-black-latin-400-normal-HW9MwEcM.woff","./assets/archivo-black-latin-ext-400-normal--j5WRK12.woff","./assets/archivo-black-latin-ext-400-normal-DQAASfvW.woff2","./assets/archivo-latin-400-normal-Bl602Mgc.woff","./assets/archivo-latin-400-normal-C81ewxNO.woff2","./assets/archivo-latin-600-normal-3BBy0ZsW.woff2","./assets/archivo-latin-600-normal-DwYieO8P.woff","./assets/archivo-latin-700-normal-D9cHMWGj.woff2","./assets/archivo-latin-700-normal-lT5TFe7H.woff","./assets/archivo-latin-ext-400-normal-B5tPZzqW.woff2","./assets/archivo-latin-ext-400-normal-DrmqtLj6.woff","./assets/archivo-latin-ext-700-normal-CgyfnKjw.woff","./assets/archivo-latin-ext-700-normal-DD_nkw6b.woff2","./assets/barlow-condensed-latin-700-normal-Dmwat-ge.woff","./assets/barlow-condensed-latin-700-normal-v1xN8_Wq.woff2","./assets/barlow-condensed-latin-800-normal-BKzMuPgK.woff2","./assets/barlow-condensed-latin-800-normal-e9GbPXiK.woff","./assets/barlow-condensed-latin-ext-800-normal-DGNyg4u8.woff2","./assets/barlow-condensed-latin-ext-800-normal-gY_0Gifi.woff","./assets/barlow-latin-500-normal-BPAOfeC8.woff2","./assets/barlow-latin-500-normal-C1h8hMer.woff","./assets/barlow-latin-600-normal-CNwfPWQD.woff","./assets/barlow-latin-600-normal-DILqtrty.woff2","./assets/barlow-latin-700-normal-A9pxMQ4z.woff2","./assets/barlow-latin-700-normal-__SGTsZ1.woff","./assets/barlow-latin-ext-500-normal-CJPcKP2Q.woff","./assets/barlow-latin-ext-500-normal-DOaysfXq.woff2","./assets/barlow-latin-ext-700-normal-BLuWmldJ.woff2","./assets/barlow-latin-ext-700-normal-CctuGmmz.woff","./assets/csv-DuRIujWx.js","./assets/ibm-plex-mono-latin-400-normal-CvHOgSBP.woff","./assets/ibm-plex-mono-latin-400-normal-DMJ8VG8y.woff2","./assets/ibm-plex-mono-latin-500-normal-CB9ihrfo.woff","./assets/ibm-plex-mono-latin-500-normal-DSY6xOcd.woff2","./assets/ibm-plex-mono-latin-600-normal-BgSNZQsw.woff2","./assets/ibm-plex-mono-latin-600-normal-DWFSQ4vo.woff","./assets/ibm-plex-mono-latin-700-normal-7sUh57Bg.woff2","./assets/ibm-plex-mono-latin-700-normal-CNHXzs6v.woff","./assets/ibm-plex-mono-latin-ext-400-normal-BmRBH3aV.woff2","./assets/ibm-plex-mono-latin-ext-400-normal-D3D2R8hC.woff","./assets/ibm-plex-mono-latin-ext-700-normal-Cwsjk1Jb.woff","./assets/ibm-plex-mono-latin-ext-700-normal-Dhimjc7-.woff2","./assets/index-Dk8JSdjQ.css","./assets/index-X7kIOZGK.js","./assets/jsQR-BnxIMv25.js","./assets/latin-400-C9SJbfz7.css","./assets/latin-400-CjeLe9eM.css","./assets/latin-500-BGuGk__7.css","./assets/latin-500-BcijS-GK.css","./assets/latin-500-CQJ7jQH7.css","./assets/latin-500-Jddzz6pu.css","./assets/latin-600-CcjomZo7.css","./assets/latin-600-D0f3tR-W.css","./assets/latin-600-DBm0TLJT.css","./assets/latin-600-Dy4qrYDy.css","./assets/latin-700-BIlO5Ogx.css","./assets/latin-700-C2RK8AbI.css","./assets/latin-700-COxhZyJx.css","./assets/latin-700-Cb4lGULL.css","./assets/latin-700-DAsIe0UO.css","./assets/latin-700-I7MeFcbm.css","./assets/latin-800-C1rDZfOg.css","./assets/latin-800-CF-NHxL8.css","./assets/latin-800-DpPwZ9XU.css","./assets/latin-ext-400-DHbnP7Dm.css","./assets/latin-ext-400-kOdFf3aO.css","./assets/latin-ext-500--yfHVMXY.css","./assets/latin-ext-500-1m2PxGmp.css","./assets/latin-ext-500-B8xXYIp-.css","./assets/latin-ext-700-9HvI7rDN.css","./assets/latin-ext-700-BGieKtrz.css","./assets/latin-ext-700-BKqMYYWZ.css","./assets/latin-ext-700-DH8tQr6J.css","./assets/latin-ext-700-DfJJ9JkG.css","./assets/latin-ext-800-D3RINGUZ.css","./assets/manrope-latin-500-normal-BYYD-dBL.woff2","./assets/manrope-latin-500-normal-DMZssgOp.woff","./assets/manrope-latin-600-normal-4f0koTD-.woff2","./assets/manrope-latin-600-normal-BqgrALkZ.woff","./assets/manrope-latin-700-normal-BZp_XxE4.woff2","./assets/manrope-latin-700-normal-DGRFkw-m.woff","./assets/manrope-latin-800-normal-BfWYOv1c.woff2","./assets/manrope-latin-800-normal-uHUdIJgA.woff","./assets/manrope-latin-ext-500-normal-EtoS1VaI.woff","./assets/manrope-latin-ext-500-normal-dm74KBQw.woff2","./assets/manrope-latin-ext-700-normal-DYOwVNan.woff2","./assets/manrope-latin-ext-700-normal-eVCcYqtJ.woff","./assets/plus-jakarta-sans-latin-500-normal-Bf-nb4oT.woff2","./assets/plus-jakarta-sans-latin-500-normal-DYtqi0QS.woff","./assets/plus-jakarta-sans-latin-600-normal-BR_Ojra4.woff","./assets/plus-jakarta-sans-latin-600-normal-DLTa1BUW.woff2","./assets/plus-jakarta-sans-latin-700-normal-CfpNZvy6.woff2","./assets/plus-jakarta-sans-latin-700-normal-DqEcQeE5.woff","./assets/plus-jakarta-sans-latin-800-normal-BRNHt2w0.woff","./assets/plus-jakarta-sans-latin-800-normal-CusIZhrK.woff2","./assets/plus-jakarta-sans-latin-ext-500-normal-9VZagAe1.woff2","./assets/plus-jakarta-sans-latin-ext-500-normal-CqEEAICU.woff","./assets/plus-jakarta-sans-latin-ext-700-normal-8-d-IyIQ.woff","./assets/plus-jakarta-sans-latin-ext-700-normal-BajbvANd.woff2","./assets/press-start-2p-latin-400-normal-KLytu4cr.woff","./assets/press-start-2p-latin-400-normal-_wFEWmAB.woff2","./assets/press-start-2p-latin-ext-400-normal-DBgyq7ky.woff","./assets/press-start-2p-latin-ext-400-normal-DpfYvR5A.woff2","./assets/print-C_euKmAO.js","./assets/report-Dtkf4UFX.js","./assets/space-grotesk-latin-700-normal-CwsQ-cCU.woff","./assets/space-grotesk-latin-700-normal-RjhwGPKo.woff2","./assets/space-grotesk-latin-ext-700-normal-BQnZhY3m.woff2","./assets/space-grotesk-latin-ext-700-normal-HVCqSBdx.woff","./assets/tauri-stub-ChMuCyMX.js","./assets/worker-c79xu7XF.js","./assets/xlsx-CvmReTta.js","./assets/zip-DpVAJ4Nf.js","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./manifest.webmanifest"];

// A stored copy that came through a redirect (some hosts send /index.html → /) can't be used to open a
// page: browsers refuse it and show an error. Keep a plain copy of the same content instead.
const plain = async (res) => (res && res.redirected
  ? new Response(await res.blob(), { status: res.status, statusText: res.statusText, headers: res.headers })
  : res);

self.addEventListener('install', (event) => {
  // Download every file of this version before it can take over.
  event.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(ASSETS.map(async (u) => {
      const res = await fetch(u, { cache: 'reload' });
      if (!res.ok) throw new Error(`${u}: ${res.status}`);
      await c.put(u, await plain(res));
    }));
  })());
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
      return (await plain(await cache.match('./index.html'))) || (await plain(await cache.match('./'))) || fetch(req);
    })());
    return;
  }
  event.respondWith(caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: true })).then((hit) => hit || fetch(req)));
});
