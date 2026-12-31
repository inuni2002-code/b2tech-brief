/* 스마트송장 입찰 상황판 — 최소 PWA 서비스 워커
   설치 요건(오프라인 대응 fetch 핸들러)만 충족하는 가벼운 패스스루 · v14 (2027-01-01 09:00 제14호 — 파주금촌새말 1순위 동산건설 19.7억·대의원회 대기, 함양~울산2 결과 미공개, 평택고덕 계약 미등록, 과천주암 취소 유지 · 104카드 · 뮤즈 배너 1/1).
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
