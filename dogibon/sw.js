/* 비투텍 도기본·SH 영업 현황판 — /b2tech-brief/dogibon/ 전용 Service Worker
   · 캐시 이름 "b2tech-dogibon-v12" (2026-12-28 영업·적용 상태 임시선택+💾저장 버튼 · NEW/갱신 배지 · 도기본 공개자료 보강 39→65건(신규 26) · 기존 4건 갱신) · 담당부서·연락처 · 뮤즈(5자) 배너·주소 복사 유지) — b2tech-brief/ 아래 다른 하위 경로(bid·home·redev·stock-radar·soil-radar·friday-cinema 등) 캐시와 섞이지 않습니다.
   · 이 스코프(/b2tech-brief/dogibon/) 안의 GET 요청만 다룹니다.
   · 네트워크 우선: 온라인이면 항상 최신(index.html·manifest), 오프라인이면 마지막 캐시로 엽니다.
   · 새 버전을 배포하면 index.html 은 항상 네트워크에서 새로 받아 자동으로 최신이 됩니다. */
var CACHE = "b2tech-dogibon-v12";
var CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./assets/b2tech-logo.png"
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
        if (k.indexOf("b2tech-dogibon-") === 0 && k !== CACHE) return caches.delete(k);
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
    fetch(req).then(function (res) {
      try {
        if (res && res.ok) {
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
