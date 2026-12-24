/* 이봉운 · 이승운 형제 가족 대만 여행 — /b2tech-brief/taipei-trip/ 전용 Service Worker
   · 캐시 이름 "taipei-trip-v2" — b2tech-brief/ 아래 다른 하위 경로 캐시와 섞이지 않습니다.
   · 이 스코프(/b2tech-brief/taipei-trip/) 안의 GET 요청만 다룹니다.
   · 화면(document)은 네트워크 우선(온라인이면 항상 최신), 오프라인이면 마지막 캐시로 엽니다.
   · 이미지·폰트·아이콘은 캐시 우선(빠름) + 뒤에서 조용히 새로 받아 둡니다. */
var CACHE = "taipei-trip-v2";
var CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./apple-touch-icon.png",
  "./assets/serif-700.woff2",
  "./assets/serif-900.woff2",
  "./assets/d1_longshan.webp",
  "./assets/d1_redhouse.webp",
  "./assets/d1_ximending.webp",
  "./assets/d2_cks.webp",
  "./assets/d2_raohe.webp",
  "./assets/d2_taipei101.webp",
  "./assets/d2_yongkang.webp",
  "./assets/d3_jiufen.webp",
  "./assets/d3_shifen.webp",
  "./assets/d3_yehliu.webp",
  "./assets/d4_checkin.webp",
  "./assets/d4_incheon.webp",
  "./assets/d4_taoyuan.webp",
  "./assets/dish01.webp",
  "./assets/dish02.webp",
  "./assets/dish03.webp",
  "./assets/dish04.webp",
  "./assets/dish05.webp",
  "./assets/dish06.webp",
  "./assets/dish07.webp",
  "./assets/dish08.webp",
  "./assets/dish09.webp",
  "./assets/dish10.webp",
  "./assets/dish11.webp",
  "./assets/dish12.webp",
  "./assets/gift01.webp",
  "./assets/gift02.webp",
  "./assets/gift03.webp",
  "./assets/gift04.webp",
  "./assets/gift05.webp",
  "./assets/gift06.webp",
  "./assets/gift07.webp",
  "./assets/gift08.webp",
  "./assets/group_7family.webp",
  "./assets/morning23.webp",
  "./assets/morning24.webp",
  "./assets/morning25.webp",
  "./assets/morning26.webp",
  "./assets/morning27.webp",
  "./assets/morning28.webp",
  "./assets/morning29.webp",
  "./assets/morning30.webp",
  "./assets/night13.webp",
  "./assets/night14.webp",
  "./assets/night15.webp",
  "./assets/night16.webp",
  "./assets/night17.webp",
  "./assets/night18.webp",
  "./assets/night19.webp",
  "./assets/night20.webp",
  "./assets/night21.webp",
  "./assets/night22.webp"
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
        if (k.indexOf("taipei-trip-") === 0 && k !== CACHE) return caches.delete(k);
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
    caches.match(req).then(function (cached) {
      var net = fetch(req).then(function (res) {
        try {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE).then(function (c) { c.put(req, copy); });
          }
        } catch (e) {}
        return res;
      })["catch"](function () {
        return cached || Response.error();
      });
      return cached || net;
    })
  );
});
