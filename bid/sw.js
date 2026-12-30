/* 스마트송장 입찰 상황판 — 최소 PWA 서비스 워커
   설치 요건(오프라인 대응 fetch 핸들러)만 충족하는 가벼운 패스스루 · v11 (2026-12-31 제13호 — 인천항 내항 1·8부두 낙찰 확정 대아건설 768.25억·함양~울산 2공구 14:00 가격개찰·평택고덕 서류 마감 D-DAY·파주금촌새말 10:00 마감·과천주암 재공고 미게시 · 104카드 유지).
   캐시를 사용하지 않는 네트워크 우선 방식이라 상황판 내용이 항상 최신으로 보입니다. */
self.addEventListener("install", function () {
  self.skipWaiting();
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request).catch(function () {
      return new Response("오프라인 상태입니다. 인터넷에 연결한 뒤 새로고침해 주세요.", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    })
  );
});
