// Offline support. Bump VERSION whenever the app's files change so phones pick up the new version.
const VERSION = 'golf-v3';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Try the network for the page so updates arrive, but fall back to the saved copy
// after 3 seconds or when there's no signal (e.g. out on the course).
function pageFirst(req) {
  // no-cache: always ask GitHub for the newest page instead of a copy the phone kept for 10 minutes.
  const net = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); }
    return res;
  });
  const slow = new Promise(r => setTimeout(r, 3000)).then(() => caches.match('index.html'));
  return Promise.race([net.catch(() => caches.match('index.html')), slow.then(hit => hit || net)])
    .then(res => res || net);
}

// Icons, fonts and other files: use the saved copy, refresh it in the background.
function savedFirst(req) {
  return caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate') { e.respondWith(pageFirst(req)); return; }
  if (url.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(savedFirst(req));
});
