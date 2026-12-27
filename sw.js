/* Cache hors ligne : le site fonctionne sans connexion après la première visite. */
const CACHE = "hict-v3";
const FILES = ["./", "index.html", "css/style.css", "js/app.js", "js/generators.js", "js/data-questions.js", "js/data-extra.js",
  "js/data-courses.js", "js/data-labs.js", "js/data-memo.js", "js/simulator.js", "js/generators2.js", "js/generators3.js", "js/data-courses2.js", "js/data-labs2.js", "js/data-extra2.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
