const prefix = "vegas27-" + self.registration.scope;
const revision = "b0a25a1b24db3f1f";
const version = prefix + "-" + revision;
const files = [
  "index.html",
  "app.js",
  "atlas.js",
  "times.js",
  "art.js",
  "itinerary.js",
  "style.css",
  "icon-192.png",
  "icon-512.png",
  "manifest.webmanifest",
];
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open(version)
      .then((c) =>
        c.addAll(
          files.map(
            (f) =>
              new Request(new URL(f, self.registration.scope), {
                cache: "reload",
              }),
          ),
        ),
      )
      .then(() => self.skipWaiting()),
  );
self.onactivate = (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith(prefix) && k !== version)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => clients.claim()),
  );
self.onfetch = (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || !u.href.startsWith(self.registration.scope))
    return;
  const path =
    u.pathname.slice(new URL(self.registration.scope).pathname.length) ||
    "index.html";
  if (!files.includes(path)) return;
  e.respondWith(
    caches
      .open(version)
      .then((c) => c.match(path))
      .then((hit) => hit || fetch(e.request)),
  );
};
