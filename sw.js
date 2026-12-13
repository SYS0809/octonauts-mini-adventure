// Change this version when the cached game assets change.
const CACHE = "octonauts-offline-v3";
const ASSETS = [
  "./",
  "index.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
  "icon.svg",
  "icon-192.png",
  "icon-512.png",
  "apple-touch-icon.png",
  "audio/crew-barnacles.mp3",
  "audio/crew-dashi.mp3",
  "audio/crew-inkling.mp3",
  "audio/crew-kwazii.mp3",
  "audio/crew-peso.mp3",
  "audio/crew-tweak.mp3",
  "audio/found.mp3",
  "audio/friend-clownfish.mp3",
  "audio/friend-crab.mp3",
  "audio/friend-dolphin.mp3",
  "audio/friend-jellyfish.mp3",
  "audio/friend-manta.mp3",
  "audio/friend-narwhal.mp3",
  "audio/friend-octopus.mp3",
  "audio/friend-otter.mp3",
  "audio/friend-penguin.mp3",
  "audio/friend-seahorse.mp3",
  "audio/friend-shark.mp3",
  "audio/friend-squid.mp3",
  "audio/friend-starfish.mp3",
  "audio/friend-turtle.mp3",
  "audio/friend-whale.mp3",
  "audio/inst-bubbles.mp3",
  "audio/inst-cables.mp3",
  "audio/inst-catch.mp3",
  "audio/inst-count.mp3",
  "audio/inst-dive.mp3",
  "audio/inst-feed.mp3",
  "audio/inst-hide.mp3",
  "audio/inst-memory.mp3",
  "audio/inst-oddone.mp3",
  "audio/inst-photo.mp3",
  "audio/inst-silhouette.mp3",
  "audio/inst-sizes.mp3",
  "audio/inst-teeth.mp3",
  "audio/inst-treasure.mp3",
  "audio/inst-wash.mp3",
  "audio/num-1.mp3",
  "audio/num-10.mp3",
  "audio/num-2.mp3",
  "audio/num-3.mp3",
  "audio/num-4.mp3",
  "audio/num-5.mp3",
  "audio/num-6.mp3",
  "audio/num-7.mp3",
  "audio/num-8.mp3",
  "audio/num-9.mp3",
  "audio/sticker-clownfish.mp3",
  "audio/sticker-crab.mp3",
  "audio/sticker-dolphin.mp3",
  "audio/sticker-jellyfish.mp3",
  "audio/sticker-manta.mp3",
  "audio/sticker-narwhal.mp3",
  "audio/sticker-octopus.mp3",
  "audio/sticker-otter.mp3",
  "audio/sticker-penguin.mp3",
  "audio/sticker-seahorse.mp3",
  "audio/sticker-shark.mp3",
  "audio/sticker-squid.mp3",
  "audio/sticker-starfish.mp3",
  "audio/sticker-turtle.mp3",
  "audio/sticker-whale.mp3"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith("octonauts-offline-") && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin || url.pathname.includes("/api/")) return;
  event.respondWith(fetch(request).catch(async () =>
    (await caches.match(request)) || (request.mode === "navigate" ? await caches.match("./index.html") : Response.error())
  ));
});
