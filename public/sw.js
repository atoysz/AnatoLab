const CACHE_NAME = 'anatolab-models-v1';

function isModelAssetPath(pathname) {
  return (
    pathname.endsWith('.glb') ||
    pathname.endsWith('/manifest.json') ||
    pathname === '/manifest.json' ||
    pathname.startsWith('/draco/')
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('anatolab-models-') && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

async function notifyCacheHit(clientId, pathname) {
  const payload = {
    type: 'ANATOLAB_CACHE_HIT',
    pathname,
    cacheName: CACHE_NAME,
  };
  try {
    if (clientId) {
      const client = await self.clients.get(clientId);
      if (client) {
        client.postMessage(payload);
        return;
      }
    }
    const windowClients = await self.clients.matchAll({
      type: 'window',
      includeUncontrolled: false,
    });
    for (const c of windowClients) {
      c.postMessage(payload);
    }
  } catch {
    // Ignore client messaging errors
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || request.mode === 'navigate') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  if (url.origin !== self.location.origin) return;
  if (!isModelAssetPath(url.pathname)) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(url.href);
      if (cached) {
        void notifyCacheHit(event.clientId, url.pathname);
        return cached;
      }

      const response = await fetch(request);
      const contentType = (response.headers.get('content-type') || '').toLowerCase();
      if (
        response.ok &&
        response.type === 'basic' &&
        !contentType.includes('text/html')
      ) {
        try {
          await cache.put(url.href, response.clone());
        } catch {
          // Ignore quota or transient cache write failures
        }
      }
      return response;
    })()
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'ANATOLAB_WARM_CACHE' || !Array.isArray(data.urls)) {
    return;
  }

  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      for (const rawUrl of data.urls) {
        if (typeof rawUrl !== 'string') continue;
        let url;
        try {
          url = new URL(rawUrl, self.location.origin);
        } catch {
          continue;
        }
        if (url.origin !== self.location.origin || !isModelAssetPath(url.pathname)) {
          continue;
        }
        const existing = await cache.match(url.href);
        if (existing) continue;

        try {
          const response = await fetch(url.href, { credentials: 'same-origin' });
          const contentType = (response.headers.get('content-type') || '').toLowerCase();
          if (
            response.ok &&
            response.type === 'basic' &&
            !contentType.includes('text/html')
          ) {
            await cache.put(url.href, response.clone());
          }
        } catch {
          // Ignore individual asset warm-cache failures
        }
      }
    })()
  );
});
