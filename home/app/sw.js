/* 비투텍 홈페이지 앱 PWA(v16) — /b2tech-brief/home/app/ 전용 Service Worker
   · 캐시 이름 "b2tech-home-app-v16" — 구버전 "b2tech-home-app-*" 캐시는 activate에서 정리합니다.
   · 네트워크 우선: 온라인이면 항상 최신 페이지(index.html)를 받습니다.
   · 오프라인이면 최근에 본 페이지와 정적 자산(로고·사진·아이콘)을 캐시에서 보여 줍니다. */
var CACHE = "b2tech-home-app-v16";
var PREFIX = "b2tech-home-app-";
var CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./b2tech-logo.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(CORE.map(function (u) {
        return cache.add(new Request(u, { cache: "reload" }))["catch"](function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf(PREFIX) === 0 && k !== CACHE) return caches.delete(k);
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
  var scopePath = new URL(self.registration.scope).pathname; /* /b2tech-brief/home/app/ */
  if (url.pathname.indexOf(scopePath) !== 0) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(function (res) {
        try {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put("./index.html", copy); });
        } catch (e) {}
        return res;
      })["catch"](function () {
        return caches.match("./index.html").then(function (r) {
          if (r) return r;
          return caches.match("./");
        }).then(function (r) {
          return r || new Response("오프라인 상태입니다. 인터넷에 연결한 뒤 새로고침해 주세요.", {
            status: 503,
            headers: { "Content-Type": "text/plain; charset=utf-8" }
          });
        });
      })
    );
    return;
  }

  /* 영상(mp4)은 Range 요청이 많아 캐시하지 않고 네트워크로 바로 보냅니다. */
  if (/\.(mp4|webm|mov)$/i.test(url.pathname)) return;

  var isStatic = req.destination === "image" || req.destination === "font" ||
    req.destination === "style" || req.destination === "script" ||
    /\.(png|jpe?g|webp|gif|svg|ico|woff2?|webmanifest)(\?|$)/i.test(url.pathname);

  event.respondWith(
    fetch(req).then(function (res) {
      try {
        if (isStatic && res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
      } catch (e) {}
      return res;
    })["catch"](function () {
      return caches.match(req).then(function (r) { return r || Response.error(); });
    })
  );
});
