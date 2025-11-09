self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('av-arts-cache-v1').then(cache => {
      return cache.addAll([
        './',
        './index.html',
        './manifest.json',
        './av.png',
        './AV_ARTS_CALENDAR_2026.pdf'
      ]);
    })
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => {
      return res || fetch(e.request).then(fetchRes => {
        if(e.request.method === 'GET'){
          caches.open('av-arts-cache-v1').then(cache => cache.put(e.request, fetchRes.clone()));
        }
        return fetchRes;
      }).catch(() => new Response('', {status:503,statusText:'Offline'}));
    })
  );
});
