# b2tech-brief — 비투텍 아침 브리핑 · 스마트송장 입찰 보드

비투텍 임직원용 정적 웹 페이지 두 개를 GitHub Pages로 서비스합니다.

- 아침 브리핑: https://inuni2002-code.github.io/b2tech-brief/
  - `index.html`, `b2tech-logo.png`, `images/` (부동산·재개발·KODA·토목 뉴스 40건과 이미지 41개)
  - PWA: `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`
  - 지난호 아카이브: `archive/dates.json`, `archive/YYYY-MM-DD.html` (표지 아래 `지난호 보기` 버튼 → `▼ 날짜별 뉴스 브리핑`)
- 스마트송장 입찰·연락처 보드: https://inuni2002-code.github.io/b2tech-brief/bid/
  - `bid/index.html`, `bid/b2tech-logo.png`, `bid/cover.png` (14개 발주처·현장 21건, 발주처·시공사 연락처)
  - PWA: `bid/manifest.webmanifest`, `bid/sw.js`, `bid/icon-192.png`, `bid/icon-512.png`, `bid/icon-maskable-512.png`
  - 검색: 카드 전체 텍스트(현장명·발주처·시공사·공종·지역·연락처·담당자) 즉시 필터, 띄어쓰기·가운뎃점 무시 다단어 검색
  - 진행 상태: 카드별 `진행 중` / `✓ 완료` 토글(localStorage `b2tech_bid_status_<ID>`), 완료 카드는 회색 음영, 상태 필터(전체/진행 중/완료)
  - 지난호 아카이브: `bid/archive/dates.json`, `bid/archive/YYYY-MM-DD.html` (표지 아래 `지난호 보기` → 미니앱은 페이지 안 인라인 전환, 웹은 별도 아카이브 페이지도 열림)
  - 아카이브 스크립트: `scripts/b2tech-archive-bid.py` (`snapshot` → `embed`)

두 페이지 모두 외부 스크립트 없이 단일 HTML이며, 표지 오른쪽 위 `📲 설치 안내`·`주소 복사` 버튼과 카톡 미리보기용 Open Graph 메타를 포함합니다. `sw.js`는 설치 요건만 충족하는 캐시 없는 네트워크 우선 패스스루입니다.
