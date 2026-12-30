// Keeps the home-screen shell (this page and its icons) so the app opens even offline and shows a clear
// "You are offline" message. The app itself comes from Google and is never cached here.
// Every home-screen app shares one site, so this one only ever touches caches named "hs-match-analysis-…".
var PREFIX = 'hs-match-analysis-', CACHE = PREFIX + 'v2';
var SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
self.addEventListener('install', function (e) {
  // cache: 'reload' skips the browser's HTTP cache, so a new version saves the new files
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: 'reload' }); })); }));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf(PREFIX) === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (u.origin !== location.origin) return;   // Google pages go straight to the network
  // Saved copy first, so the page and its loading skeleton show at once even on a slow network. A fresh copy is
  // saved in the background for next time, so a new version shows the second time the page is opened.
  var fresh = fetch(e.request, { cache: 'no-cache' }).then(function (res) {
    if (!res.ok) return res;
    var copy = res.clone();
    return caches.open(CACHE).then(function (c) { return c.put(u.origin + u.pathname, copy); }).then(function () { return res; });
  });
  e.waitUntil(fresh.catch(function () {}));   // offline or a failed refresh: keep the saved copy
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) { return hit || fresh; }));
});
