# b2tech-brief — 비투텍 아침 브리핑 · 스마트송장 입찰 상황판

비투텍 임직원용 정적 웹 페이지 두 개를 GitHub Pages로 서비스합니다.

- 아침 브리핑: https://inuni2002-code.github.io/b2tech-brief/
  - `index.html`, `b2tech-logo.png`, `images/` (부동산·재개발·KODA·토목 뉴스 40건과 이미지 41개)
  - PWA: `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`
  - 지난호 아카이브: `archive/dates.json`, `archive/YYYY-MM-DD.html` (표지 아래 `지난호 보기` 버튼 → `▼ 날짜별 뉴스 브리핑`)
- 스마트송장 입찰 상황판: https://inuni2002-code.github.io/b2tech-brief/bid/
  - `bid/index.html`, `bid/b2tech-logo.png`, `bid/cover.png` (14개 발주처·현장 21건, 발주처·시공사 연락처)
  - PWA: `bid/manifest.webmanifest`, `bid/sw.js`, `bid/icon-192.png`, `bid/icon-512.png`, `bid/icon-maskable-512.png`
  - 검색: 카드 전체 텍스트(현장명·발주처·시공사·공종·지역·연락처·담당자) 즉시 필터, 띄어쓰기·가운뎃점 무시 다단어 검색
  - 영업 현황: 카드별 `진행 중` / `✓ 완료` 토글(localStorage `b2tech_bid_status_<ID>`), 완료 카드는 회색 음영, 상태 필터(누적 현황/진행 중/완료). `누적 현황`은 첫 추출일(2026-12-19)부터의 모든 고유 현장(data-id 중복 제거: 오늘 호 + 과거 아카이브에만 있는 누적 풀 `<!-- BID_CUMULATIVE_START -->`~`<!-- BID_CUMULATIVE_END -->`) 기준으로 집계하며, 지난호 보기는 선택한 날짜의 호 기준으로 표시
  - 지난호 아카이브: `bid/archive/dates.json`, `bid/archive/YYYY-MM-DD.html` (표지 아래 `지난호 보기` → 미니앱은 페이지 안 인라인 전환, 웹은 별도 아카이브 페이지도 열림)
  - 아카이브 스크립트: `scripts/b2tech-archive-bid.py` (`snapshot` → `embed`, 지난호 인라인 + 누적 고유 현장 풀 임베드, 정적 `<a href>` 95개 안전 상한 초과 시 오래된 카드 링크를 일반 텍스트 URL로 자동 축약)
- 5대 AI 실전 업무 지시문 800선 — 1탭 복사 (전 직원 공유 공개 PWA): https://inuni2002-code.github.io/b2tech-brief/ai-prompts/
  - `ai-prompts/index.html` — Gemini·ChatGPT·Claude·Pickle·Muse 각 160선(총 800선, 10개 업무 분야) 인라인 내장, 실시간 검색, AI 탭 6개, 분야 칩 11개, `⭐ 즐겨찾기만`(localStorage `ai-prompts-favs-v1`), 카드 1·2depth 펼침(이럴 때·기대 결과), `📋 복사` 1탭(navigator.clipboard + textarea fallback, ✅ 피드백·토스트), `↓ 앱 설치 (PC·모바일)` 3탭 모달(갤럭시·아이폰·PC), `📤 동료에게 공유`(Web Share + 링크 복사), `📄 PDF 다운로드`(191쪽 통합판 사본 `prompts_800_final_2026-12-25.pdf`)
  - PWA: `ai-prompts/manifest.webmanifest`, `ai-prompts/sw.js`(캐시 `ai-prompts-v1`, 네트워크 우선 · 오프라인 리로드), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`
  - 공개 배포(전 직원 공유 목적 · 개인정보 0건 · 검색 차단 없음). 오프라인 단독 HTML 백업: `downloads/5대AI_실전업무_지시문_800선_1탭복사_2026-12-25.html`. 빌더 `ai-prompts/build_ai_prompts_pwa.py`, 검증 `ai-prompts/verify_ai_prompts.py`
- 데일리 주식 레이더 (비공개 PWA): https://inuni2002-code.github.io/b2tech-brief/stock-radar/
  - `stock-radar/index.html` — 2호 보강판 · ETF 5종목 통합 7탭(매수 관찰 12 · ETF 5 · 매도·주의 점검 15 · 리포트 · 4자 회의 · 기준 · 사후관리), `📲 홈 화면 설치` 버튼과 안내 모달(안드로이드/아이폰/카카오톡)
  - PWA: `stock-radar/manifest.webmanifest`, `stock-radar/sw.js`(캐시 `b2tech-stock-v1`, 네트워크 우선), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`
  - 검색 차단: `<meta name="robots" content="noindex, nofollow, noarchive">` + `robots.txt` `Disallow: /stock-radar/`. 외부 공유 금지(참고용 관찰·점검 리스트, 투자 권유 아님)
- 비투텍 토취원·사토 레이더 v1.5 (비공개 PWA): https://inuni2002-code.github.io/b2tech-brief/soil-radar/
  - `soil-radar/index.html` — 공개 129건(기본 49건) 내부 상황판 · 거리 매칭 · 실거래 이력 2,265행 · Track B 등록 · 수익화·수집 · 영업 가이드 6탭, `📲 홈 화면 설치` 버튼과 안내 모달(안드로이드/아이폰/카카오톡)
  - PWA: `soil-radar/manifest.webmanifest`, `soil-radar/sw.js`(캐시 `b2tech-soil-v1`, 네트워크 우선), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`
  - 검색 차단: `<meta name="robots" content="noindex, nofollow, noarchive">` + `robots.txt` `Disallow: /soil-radar/`. 내부 전용 · 외부 공유 금지(실거래 상·하차지 이력 포함). 정적 배포본에서는 미니앱 `/api/` 호출을 hostname 체크로 차단
- 서울시 도기본·SH공사 영업 현황판 (비공개 PWA): https://inuni2002-code.github.io/b2tech-brief/dogibon/
  - `dogibon/index.html` — 도기본 39건 + SH공사 60건(준공·마감 15건 제외) · 기관 전환 · 공정단계·운반유형·물량·카테고리 필터 · 검색 · 2depth 상세 · CSV 다운로드, `📲 홈 화면 설치` 버튼과 안내 모달(안드로이드/아이폰/카카오톡)
  - PWA: `dogibon/manifest.webmanifest`, `dogibon/sw.js`(캐시 `b2tech-dogibon-v1`, 네트워크 우선), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `dogibon/assets/b2tech-logo.png`
  - 검색 차단: `<meta name="robots" content="noindex, nofollow, noarchive">` + `robots.txt` `Disallow: /dogibon/`. 내부 전용 · 외부 공유 금지(원본 그대로, 링크 아는 사람만 열람). 정적 배포본에서는 미니앱 `/api/` 호출을 hostname 체크로 차단하고, CSV 2종은 빌드 시점 응답을 인라인해 동일 동작. 상태·메모·담당자·물량 수정은 정적 배포본에서 화면에만 반영(저장은 피클 미니앱에서)
- 2027 치앙마이 골프 여행 (비공개 PWA): https://inuni2002-code.github.io/b2tech-brief/chiangmai-golf/
  - `chiangmai-golf/index.html` — 2027.01.20–01.26 · 5박 7일 · 4인 · 5개 구장, 하단 3탭(일정 DAY 1~7 · 구장·숙소 7곳 · 안내·체크), 밝은 골프 리조트 톤(크림 `#FAF8F2`·포레스트 그린 `#1E4D3B`·샴페인 골드 `#C29B48`), `↓ 홈 화면에 설치` 글래스 필 버튼과 3탭 설치 안내 모달(안드로이드/아이폰/카카오톡), 출국 체크리스트 localStorage 저장, 공식 홈페이지·Google Maps 링크 16개. 1depth는 큰 사진 + 이름/티오프 + 차량 1줄 + `공식`·`지도` 버튼만 두고, 시간표·사진 갤러리·바우처 주의사항·유의사항·전화번호는 카드를 탭하면 열리는 2depth 상세 시트(`#detailModal`)로 분리
  - PWA: `chiangmai-golf/manifest.webmanifest`, `chiangmai-golf/sw.js`(캐시 `chiangmai-golf-v3`, 페이지 네트워크 우선 + 사진·폰트 설치 캐시), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `img/*.webp`(21장), `fonts/serif-600·700.woff2`(Noto Serif KR 서브셋)
  - 검색 차단: `<meta name="robots" content="noindex, nofollow, noarchive">` + `robots.txt` `Disallow: /chiangmai-golf/`. 예약 확정번호·항공 예약번호·여권번호·개인 연락처 등 민감정보 0건(공식 대표번호와 몽키트래블 대표번호 `02-720-2633`·`kr@monkeytravel.com`만 수록)
- LeeArt company 홈페이지: https://inuni2002-code.github.io/b2tech-brief/riart/
  - 웹 전용: `riart/index.html`, `riart/assets/` (AI 생성 에디토리얼 비주얼 7종 WebP: hero, hero-m, office, eap, teambuilding, event, still-life + 공식 로고 자산: leart-logo-cream/rose/wine, leart-lockup-cream, leart-short-cream/rose, leart-mark-cream/rose/wine, leart-icon-192)
  - 앱 전용(PWA): `riart/app/index.html` — 모바일 하단 4탭(홈·프로그램·강사진/대표·문의), 인터랙티브 설치 안내 위저드(안드로이드/아이폰/카카오톡), `웹 버전 보기` 버튼, `manifest.webmanifest`, `sw.js`, 아이콘 3종
  - 피클 미니앱 `LeeArt company` (`mini-apps/riart-company-app/index.html`, id `81ebe9b2-768f-48a4-a19a-a1ca0075f607`)

비투텍 페이지들은 외부 스크립트 없이 단일 HTML이며, 표지 오른쪽 위 `📲 설치 안내`·`주소 복사` 버튼과 카톡 미리보기용 Open Graph 메타를 포함합니다. `sw.js`는 설치 요건만 충족하는 캐시 없는 네트워크 우선 패스스루입니다. LeeArt company 페이지는 Google Fonts(Hahmlet·Noto Serif KR·Playfair Display — 로고 워드마크와 같은 세리프)를 쓰고, 문의 폼은 메일 앱(`mailto:jjssieei@naver.com`)을 엽니다.
