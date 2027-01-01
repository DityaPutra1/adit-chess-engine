
const CACHE = "adit-chess-shell-v7";

const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",
  "./chess.js",
  "./stockfish-19-lite-single.js",
  "./stockfish-19-lite-single.wasm"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);

  if (
    event.request.method !== "GET" ||
    url.origin !== self.location.origin
  ) return;

  // File mesin besar: ambil dari cache dulu.
  // File aplikasi: ambil dari internet dulu agar pembaruan langsung muncul.
  const engine = url.pathname.includes("stockfish");

  const fromNetwork = () =>
    fetch(event.request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
      }
      return response;
    });

  event.respondWith(
    engine
      ? caches.match(event.request).then(cached => cached || fromNetwork())
      : fromNetwork().catch(() =>
          caches.match(event.request).then(cached => cached || Response.error())
        )
  );
});
