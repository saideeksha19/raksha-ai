/* Raksha AI - Offline Emergency Brain Service Worker (Phase 6, additive)
 * Scope intended: /offline-brain/
 * Owns only caches with prefix: raksha-offline-brain-
 */

const CACHE_PREFIX = 'raksha-offline-brain-';
const CACHE_VERSION = 'raksha-offline-brain-v1';
const OFFLINE_SHELL_URL = '/offline-brain';
const PROTOCOLS_URL = '/offline-brain/protocols.json';

const PRECACHE_URLS = [
  OFFLINE_SHELL_URL,
  PROTOCOLS_URL,
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    await cache.addAll(PRECACHE_URLS.map((u) => new Request(u, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => {
      if (key.startsWith(CACHE_PREFIX) && key !== CACHE_VERSION) {
        return caches.delete(key);
      }
      return Promise.resolve(false);
    }));
    await self.clients.claim();
  })());
});

function isSensitiveOrExcluded(url, request) {
  // Never cache Gemini/API calls or anything that could be sensitive submissions
  if (url.pathname.startsWith('/api/ai-intelligence')) return true;
  if (url.pathname.startsWith('/api/')) {
    // Do not cache API responses by default in this offline brain SW
    return true;
  }
  if (request.method && request.method !== 'GET') return true;
  // Never cache credentials/keys (should not appear), avoid query strings that may carry data
  if (url.search && url.search.length > 0 && url.pathname !== OFFLINE_SHELL_URL) return true;
  return false;
}

function isImmutableLocalAsset(url) {
  // Hashed Next static assets are immutable
  if (url.pathname.startsWith('/_next/static/')) return true;
  // Our versioned public offline assets
  if (url.pathname === PROTOCOLS_URL) return true;
  return false;
}

async function cacheFirst(request) {
  const cached = await caches.match(request, { ignoreSearch: false });
  if (cached) return cached;
  const response = await fetch(request);
  if (response && response.ok) {
    const cache = await caches.open(CACHE_VERSION);
    cache.put(request, response.clone());
  }
  return response;
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      const cache = await caches.open(CACHE_VERSION);
      cache.put(request, response.clone());
    }
    return response;
  } catch (err) {
    const cached = await caches.match(request, { ignoreSearch: false });
    if (cached) return cached;
    throw err;
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (isSensitiveOrExcluded(url, request)) return;

  // Navigation requests within offline-brain scope: network-first with offline shell fallback
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_VERSION);
          cache.put(request, response.clone());
        }
        return response;
      } catch {
        const cachedPage = await caches.match(request);
        if (cachedPage) return cachedPage;
        const shell = await caches.match(OFFLINE_SHELL_URL);
        if (shell) return shell;
        return new Response('Offline content is not yet available. Please prepare offline emergency information while online, then try again. Call 112 in an emergency.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }
    })());
    return;
  }

  // Same-origin GETs: cache-first for immutable/local emergency assets, network-first for others in scope
  if (isImmutableLocalAsset(url) || url.pathname === PROTOCOLS_URL) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // For other assets needed by offline-brain (e.g. Next chunks), try cache-first after being cached, else network and cache
  if (url.pathname.startsWith('/_next/') || url.pathname.startsWith('/offline-brain')) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_VERSION);
          cache.put(request, response.clone());
        }
        return response;
      } catch (err) {
        const fallback = await caches.match(request);
        if (fallback) return fallback;
        throw err;
      }
    })());
  }
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
