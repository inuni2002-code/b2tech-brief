/* 스마트송장 입찰 상황판 — 최소 PWA 서비스 워커
   설치 요건(오프라인 대응 fetch 핸들러)만 충족하는 가벼운 패스스루 · v12 (2026-12-31 제13호 보완 15:55 — 파주금촌새말 11:00 개찰 완료·1순위 동산건설 19.7억(2개사·최종 대의원회 선정 예정)·신안 비금~암태·형산강 3개 지구 조달청 1월 계획 이월 포함 확인 · 104카드 유지).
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
