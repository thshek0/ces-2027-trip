const prefix = "vegas27-" + self.registration.scope;
const revision = "a2a4d520b4e5e5ed";
const version = prefix + "-" + revision;
const files = [
  "app.js",
  "art.js",
  "atlas.js",
  "icon-192.png",
  "icon-512.png",
  "img/agibot.jpg",
  "img/agilex.jpg",
  "img/agility.jpg",
  "img/astribot.jpg",
  "img/bosch.jpg",
  "img/daimon.jpg",
  "img/dexmal.jpg",
  "img/dyna.jpg",
  "img/elephant.jpg",
  "img/exotechhk.jpg",
  "img/franka.jpg",
  "img/galaxea.jpg",
  "img/galbot.jpg",
  "img/inspire.jpg",
  "img/lg-cloid.jpg",
  "img/limx.jpg",
  "img/linkerbot.jpg",
  "img/morphi.jpg",
  "img/neura.jpg",
  "img/paxini.jpg",
  "img/pndbotics.jpg",
  "img/qualcomm.jpg",
  "img/robbyant.jpg",
  "img/robotera.jpg",
  "img/robotis.jpg",
  "img/sharpa.jpg",
  "img/switchbot.jpg",
  "img/triage_logos.webp",
  "img/unitree.jpg",
  "img/wanaichef.jpg",
  "img/wirobotics.jpg",
  "img/wonik.jpg",
  "img/xela.jpg",
  "img/xynova.jpg",
  "img/yimu.jpg",
  "index.html",
  "itinerary.js",
  "manifest.webmanifest",
  "picks.js",
  "study-guide.pdf",
  "style.css",
  "times.js",
  "triage-data.js",
  "triage.html"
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
