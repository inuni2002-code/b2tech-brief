/* 2027 치앙마이 골프 여행 — /b2tech-brief/chiangmai-golf/ 전용 Service Worker
   · 캐시 이름 "chiangmai-golf-v1" — b2tech-brief/ 아래 다른 하위 경로 캐시와 섞이지 않습니다.
   · 이 스코프(/b2tech-brief/chiangmai-golf/) 안의 GET 요청만 다룹니다.
   · 페이지(navigate)는 네트워크 우선 → 온라인이면 항상 최신, 오프라인이면 마지막 캐시.
   · 사진·폰트·아이콘은 설치 때 미리 캐시 → 오프라인에서도 그대로 보입니다.
   · 새 버전을 배포하려면 CACHE 이름의 v 번호를 올리세요. */
var CACHE = "chiangmai-golf-v1";
var CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./fonts/serif-600.woff2",
  "./fonts/serif-700.woff2",
  "./img/hero.webp",
  "./img/d1_a.webp",
  "./img/d1_b.webp",
  "./img/d1_c.webp",
  "./img/d2_a.webp",
  "./img/d2_b.webp",
  "./img/d2_c.webp",
  "./img/d3_a.webp",
  "./img/d3_b.webp",
  "./img/d3_c.webp",
  "./img/d4_a.webp",
  "./img/d4_b.webp",
  "./img/d4_c.webp",
  "./img/d5_a.webp",
  "./img/d5_b.webp",
  "./img/d5_c.webp",
  "./img/d5_d.webp",
  "./img/d6_a.webp",
  "./img/d6_b.webp",
  "./img/d6_c.webp",
  "./img/moose_room.webp"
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
        if (k.indexOf("chiangmai-golf-") === 0 && k !== CACHE) return caches.delete(k);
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
  var scopePath = new URL(self.registration.scope).pathname;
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

  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        try {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copy); });
          }
        } catch (e) {}
        return res;
      })["catch"](function () { return Response.error(); });
    })
  );
});
