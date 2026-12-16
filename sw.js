/* Voca English — offline shell */
var CACHE = "voca-english-v21";
var ASSETS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "assets/css/app.css",
  "assets/css/fonts.css",
  "assets/js/content-kids.js",
  "assets/js/content-kids2.js",
  "assets/js/content-placement.js",
  "assets/js/content-grammar.js",
  "assets/js/content-writing.js",
  "assets/js/content-phrases.js",
  "assets/js/content-dialogues.js",
  "assets/js/content-adult.js",
  "assets/js/content-general.js",
  "assets/js/app.js",
  "assets/audio/index.json",
  "assets/fonts/rubik-arabic.woff2",
  "assets/fonts/rubik-latin.woff2",
  "assets/fonts/rubik-latin-ext.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-180.png",
  "icons/icon-maskable-512.png"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () { return hit || caches.match("index.html"); });
    return hit || net;
  }));
});
