# 베트남 여행 스마트 가이드

실전 회화, 0 떼고 2 나누기 환율 계산기, 고수 빼기 스위치, 문화·에티켓, 긴급 연락처를 담은 한 페이지짜리 여행 가이드 사이트입니다.

> 새 Claude 계정에서 이어서 작업한다면 [HANDOFF.md](HANDOFF.md)를 먼저 읽어 주세요. 앱 출시 순서는 [docs/app-store-guide.md](docs/app-store-guide.md)에 있어요.

## 폴더 구성

| 경로 | 내용 |
| --- | --- |
| `site/index.html` | 실제로 공개되는 파일. Cloudflare Pages가 `site` 폴더를 그대로 올립니다. |
| `site/favicon.*`, `site/*.png` | 사이트 아이콘(브라우저 탭·홈 화면). `tools/make_icons.py`로 다시 만들 수 있어요. |
| `site/img/food/*.webp` | 메뉴판 사진 (640×480). 원본에서 `tools/make_food_photos.py`로 만들어요. 메뉴 id와 파일 이름이 같아야 해요. |
| `site/img/exp/*.webp` | 문화체험 카드 사진 (16:9, 960×540). 파일 이름은 체험 id(예: `lanternboat.webp`)와 같게 하고, `EXP_PHOTOS`에 id를 적어야 보여요. |
| `src/page.html` | 화면 구조, 문구, 회화·메뉴 데이터, 동작 스크립트 (수정은 주로 여기서) |
| `src/input.css` | 색상과 공통 스타일. 어두운 화면(기본)과 밝은 화면 색이 같은 이름의 변수로 두 벌 있어요. |
| `src/icons.json` | 페이지에 쓰인 아이콘 모음 (빌드할 때 자동 갱신) |
| `build.py` | `src`를 합쳐 `site/index.html`을 만드는 스크립트 |
| `site/_headers` | 보안 헤더 설정 (Cloudflare Pages·Netlify 공통) |
| `netlify.toml` | 예전 호스팅(Netlify) 설정 |
| `site/google*.html` | 구글 서치 콘솔 소유 확인 파일. 지우면 소유 확인이 풀려요. |
| `site/sitemap.xml`, `site/robots.txt` | 검색엔진용 파일 (빌드할 때 자동 생성). 도메인을 바꾸면 `build.py`의 `SITE_URL`을 고치세요. |

## 호스팅

공개 주소: https://vietnamguide.pages.dev

Cloudflare Pages(프로젝트 이름 `vietnamguide`)가 이 저장소의 `main` 브랜치를 자동으로 배포합니다. 설정: 빌드 명령 없음, 출력 폴더 `site`.
예전 주소 https://vietnamguides.netlify.app 은 `netlify.toml`의 설정으로 새 주소로 넘어갑니다 (Netlify가 다시 배포될 때 적용).

## 수정하는 방법

**Claude에게 요청하기 (권장)**
Claude와의 대화에서 이 저장소 주소와 함께 바꾸고 싶은 내용을 말하면, Claude가 고친 뒤 저장소에 올리고 Cloudflare Pages가 1~2분 안에 사이트를 자동으로 업데이트합니다.

**GitHub에서 직접 고치기**
`site/index.html`을 GitHub 웹 편집기로 열어 글자를 바꾸고 커밋해도 바로 반영됩니다. 다만 다음에 Claude가 빌드할 때 덮어쓰지 않도록, 직접 고친 내용이 있다면 요청할 때 함께 알려 주세요.

## 문구와 데이터 위치 (`src/page.html`)

- `T` : 버튼·메뉴·안내 문구 (한국어 `ko`, 영어 `en`), 문화 & 에티켓 문장
- `CITIES` : 문화체험 탭의 도시별 여행 정보 10곳 (다낭, 호이안, 후에, 나트랑, 푸꾸옥, 하노이, 하롱베이, 사파, 호치민, 달랏). 가는 법·공항에서 시내·여행 시기·일정·숙소·이동·음식·팁. `aka`는 체험 카드를 찾을 때 쓰는 도시 이름, `k`는 도시 바로가기 검색어예요.
- `GIFT_PHOTOS` : 사진이 있는 기념품 id. 사진은 `site/img/gift/<id>.webp`(16:9, 800x450)이고 `python3 tools/make_gift_photos.py <원본 폴더>`로 만들어요.
- `GIFTS`, `GIFT_CUSTOMS` : 문화체험 탭의 기념품 추천(카테고리 coffee·food·craft, 특산 도시 `city`)과 한국 입국 면세 한도·반입 금지 안내. 가격은 마트·브랜드 매장 기준이에요.
- `EATS` : 도시별 현지인 맛집(길거리 식당). 하노이·호치민·다낭은 미쉐린 가이드 2026 수록 집(`mich`: `bib` 빕 구르망, `sel` 수록)에서, 나머지는 2025~2026년 베트남 여행 기사에서 골랐어요. 영업시간 `hours`·가격 `price`는 출처가 있는 것만 넣고, 없으면 빼 둬요(카드에서 줄이 사라져요). `dish`는 메뉴판(`DISHES`) id로 '메뉴판에서 보기' 링크가 돼요. 북마크는 `r:` 접두어예요.
- `MARKET_PHRASES` : 문화 & 에티켓의 '전통시장 바가지 · 사기 피하는 법' 카드에 나오는 시장 회화(존댓말 em / 반말 tôi). 카드 문구는 `c_mk*` 키예요.
- `SPOTS` : 도시별 유명 관광지 (`city`로 도시를 정해요). 주소 `addr`는 베트남어로, 2025년 7월 행정구역 개편 뒤의 새 동 이름을 확인된 곳만 적었어요. 운영 시간·입장료 `info`는 확인된 것만 넣고 모르면 비워 둬요.
- `EXPERIENCES` : 도시별 체험 카드 (`city`로 도시를 정해요). 가격의 `{krw:150000}`은 실시간 환율로 원화가 표시되는 자리예요. `EXP_PHOTOS`에 사진이 있는 체험 id를 적어요.
- `PREP_ENTRY`, `PREP_BAN`, `PREP_LIFE`, `PREP_MONEY`, `PREP_WEATHER`, `PREP_CHECK` : 여행 준비 탭 (입국 규정, 반입 금지, 생활 정보, 환전·ATM, 날씨, 체크리스트)
- `PHRASES` : 실전 회화 (존댓말/반말, 한글 발음). 분류는 `CATS`와 문구 `cat_*`(한국어·영어)에 있고, 문장마다 `cat`으로 정해요. 식당(`food`)과 카페(`cafe`)처럼 두 분류에서 다 쓰는 문장은 `cat`은 하나만 두고 `also: ['cafe']`를 덧붙이면 둘 다에 보여요(북마크는 그대로).
- `DISHES`, `WORDS`, `SWITCHES` : 음식 메뉴, 메뉴판 단어, 고수 빼기 스위치
- `MISSIONS`, `CALL_CENTER` : 대사관·총영사관·영사안전콜센터 연락처
- `CURRENCIES` : 환율 계산기에서 고를 수 있는 통화 (원, 달러, 유로, 엔, 위안 등 12개). `def`는 실시간 환율을 못 불러올 때 쓰는 기본 환율(1단위당 동, 2026-10-28 기준)이에요. 바꾸면 문구 `rateFallback`의 날짜도 같이 고쳐요. 간편 계산 규칙(0 몇 개 떼고 ÷/× 몇)은 환율에 맞춰 자동으로 골라져요. 계산기에서 다른 통화를 골라도 사이트의 다른 가격 표시(`{krw:…}`)는 원화로 남아요.

## 환율

공개 사이트는 열 때마다 공개 환율 API(ExchangeRate-API, 실패 시 Currency API)에서 달러 기준 환율을 한 번에 불러와, 계산기의 모든 통화를 동으로 환산합니다 (동 기준으로 받으면 작은 값이 반올림돼 부정확해요).

---

### Notes for Claude (maintenance)

- Source of truth is `src/page.html` + `src/input.css`. Run `python3 build.py` after every change, then commit both `src/` and `site/index.html`.
- Before building, check whether `site/index.html` was edited by hand on GitHub (compare it with a fresh build of the current `src`); port any manual edits into `src/page.html` first so they are not overwritten.
- Tailwind v3.4.17 standalone CLI is downloaded to `bin/` on first build (git-ignored). Icons come from react-icons (Remix) / Font Awesome Free when available, else from `src/icons.json`; a new icon name that is in neither source is reported as MISSING.
- Hosting: Cloudflare Pages project `vietnamguide` (https://vietnamguide.pages.dev), output dir `site`, no build command. Netlify (vietnamguides.netlify.app) is retired; its netlify.toml only 301-redirects to the new URL. Netlify free credits ran out in Oct 2026, so avoid relying on it.
- Site name in Google results: `SITE_NAME` / `SITE_ALT_NAMES` in build.py feed `og:site_name` and the home page's `WebSite` JSON-LD. Without it Google labels pages.dev results "Cloudflare". Check the JSON-LD with validator.schema.org (the Rich Results Test does not support site names).
- Google Search Console / Naver: use the HTML meta-tag method (put tags in `HEAD_META` in build.py). Cloudflare Pages 308-redirects `/x.html` to `/x`, so file-based verification can fail. Both are registered: Google (google-site-verification) and Naver Search Advisor (naver-site-verification, added 2026-11-03). Removing either tag drops that ownership check.
- The Claude page version is written to `build/claude-page.html` (git-ignored). Claude page: https://claude.ai/artifact/CTnwBVkGrjGXhuVpcU2zB3 — publish it with the Artifact tool; it reads the live rate from its db doc `rates/krw_vnd` (`krwPer1000Vnd` for won, `vndPer` = dong per 1 unit by currency code for the other calculator currencies; a missing currency uses its default), refreshed by the scheduled task "베트남 가이드 환율 갱신".
- Original culture & etiquette copy comes from the owner's earlier Readdy site; keep its Korean text unchanged unless asked.
- Look (Nov 2026): Hanoi shop signs (biển hiệu). `.sign-red|green|blue|yellow` in `src/input.css` hold the sign colours; the hero tagline sits on a red cloth banner (`.banner`, yellow lettering, unrolls once on load) tied with four ropes to a post on each side (`drawRopes()` draws them in `#hero-ropes` from the banner's layout; on phones the ropes run to the frame edges), and the desktop tabs are small signs (Vietnamese word on top, `data-sign` sets the colour; the phone tab bar uses the same colour). Display face `font-sign` = Anton (Latin/Vietnamese) + Black Han Sans (Korean), for the brand, hero, tabs and section titles only; body text stays Be Vietnam Pro / Noto Sans KR. Corners are squarer than Tailwind's defaults (borderRadius in tailwind.config.js). The hero painting (`drawHero`) has a night version (dark theme) and a day version (light theme) from the same seed; `.hero-veil` sets the overlay per theme.
- Phone first screen (Dec 2026, widths up to 559px): same look as the desktop (painted hero, red banner, ropes, shop-sign tabs) but laid out for a thumb. The hero never covers the painting (`@media (max-width:559px)` block at `src/input.css`, `.hero` becomes a column: the tagline is plain heavy lettering on the page background above the picture (left-aligned, last phrase in the accent colour, a small red `XIN CHÀO VIỆT NAM` shop-sign tag from `.banner::before`), then the full-width painting, then the search box; the description, red cloth banner and ropes (`#hero-ropes`) are desktop/tablet only), the 문화체험 tab starts with `quickPhrases()` (four shop-sign plates that open the phrase tab on 식당 / 카페 / 교통 & 이동 / 긴급 상황 through the `phrase-go` action) and `cityRail()` (the desktop `cityListCard()` cards in a sideways-scrolling row, `city-pick` jumps to the city guide; the 3x3-style picker shows from 560px, five per row). The phone tab bar (up to 767px) is six small shop signs like the desktop tabs (`.tab-m`, Vietnamese caption plus Korean label). build.py's prerender looks for the exact empty `<main>` tag, so keep that tag's classes unchanged.
- Themes (Oct 2026): dark is the default; `<html data-theme="light">` swaps the token values in `src/input.css` (300/400 of the colour scales become darker text inks in light, 500 stays the fill). Elements with class `theme-dark` (hero painting, footer, logo, banknote tiles) keep dark tokens in both themes. A tiny `<script data-boot="theme">` in the head applies the saved theme before first paint; build.py splits on the exact string `<script>`, so any extra head script must carry an attribute.
- 문화체험 views: `state.expView` = 'city' | 'culture' | 'gift'; `#culture` and `#gift` (and `setTab('culture'|'gift')`) open those views. Souvenir prices and Korea import rules were checked Oct 2026; recheck yearly (the 2025 alcohol rule change: 2 L / USD 400, no bottle limit).
- City map (Nov 2026): the 도시별 여행 card opens with a map of Vietnam (`VMAP`, `MAP_PINS`, `vmapInner()`), drawn inline from Natural Earth outlines (public domain) by `tools/make_map.py` (run it on a sparse clone of nvkelso/natural-earth-vector and paste the output into `VMAP`). No map tiles or outside requests. A pin opens a popup with the city's quick facts and 가이드 보기, which selects the city and scrolls to its guide. Nine guides (Nov 6, 2026): 다낭 and 호이안, 하노이 and 하롱베이 are separate cities, and 후에 was added with its own pin (Đà Nẵng's label sits on the right so it clears Huế's dot). `server/lib.js` CITY_IDS lists them for reviews. Hạ Long has no local-eatery list yet. The frame stops at 111°E.
- City guides (Nov 2026): each city in `CITIES` has `quick` (one-line facts for the five tiles: flight, airport to town, best time + rainy season, typical trip, where to stay); the longer `info` and `tips` fold under 자세히 보기. Sight, eatery and experience cards fold too (`<details data-card>`): the first sentence (or what to order) shows, the rest opens on tap, and `state.openCards` keeps opened cards open across re-renders. Keep `quick` in step when `info` changes.
- Tabs (Oct 19, 2026): 긴급 상황 holds emergency numbers, missions and SOS phrases only; the notes card (`notesCard()`) lives at the end of 여행 준비 (see the 내 여행 노트 line below).
- Tabs (Oct 2026): 문화체험 (`exp`) holds two views, 도시별 여행 (`state.expView = 'city'`) and 문화 & 에티켓 (`'culture'`, the old culture tab). `setTab('culture')`, `#culture` and a saved `culture` tab all open the etiquette view, so old links keep working.
- Local eats (`EATS`): prices and hours change often; recheck every few months (Michelin Guide Vietnam is updated each June). Bánh Cuốn Thanh Vân is listed by street only (Hàng Gà) because sources give different house numbers.
- Sights (`SPOTS`): Hồ Chí Minh Mausoleum is closed 4 Sep–2 Nov 2026; VinWonders Nha Trang cable car is closed 26 Oct–10 Nov 2026; Saigon Notre-Dame is still under restoration. Remove or update these notes after the dates pass.
- City facts were checked in Oct 2026. Time-sensitive ones to recheck: Đà Lạt–Incheon flights (expected from Dec 2026), Long Thành airport (opens Dec 2026, international flights move in phases to 2028), Bà Nà Hills and Hòn Thơm cable car 2026 price lists, Phú Quốc VinBus fares, Hanoi Train Street access.

## 검색엔진용 첫 화면 미리 그리기

`python3 build.py`는 마지막에 `tools/prerender.js`(Playwright)로 페이지를 한 번 열어 첫 화면(도시별 여행 · 다낭)을 `site/index.html`의 `<main>` 안에 HTML로 넣어 둬요. 자바스크립트를 실행하지 않는 검색 로봇(네이버 등)도 내용을 읽을 수 있게 하려는 것이고, 실제 방문자 화면은 스크립트가 바로 다시 그려요. Playwright가 없는 환경에서는 이 단계만 건너뛰어요.

## 사이트 소개 · 개인정보처리방침 · 문의 페이지

`src/pages/`의 `about.html`, `privacy.html`, `contact.html`(본문)과 `layout.html`(공통 틀)로 `site/about.html` 등을 만들어요. 제목·설명·수정일은 `build.py`의 `PAGES`에 있어요. 공개 연락처는 vietnamguide708@gmail.com 이에요. 방문 통계·광고·로그인처럼 정보를 모으는 기능을 넣을 때는 `privacy.html`을 먼저 고치고 시행일을 바꿔요.

## 방문 통계 · 광고 · 제휴 링크 켜기 (개인정보처리방침 스위치)

개인정보처리방침과 사이트 소개에 들어갈 문구는 `src/pages/privacy.html`, `about.html`에 `<!--if:ads-->…<!--end-->`처럼 미리 써 두었어요. 실제로 쓰기 전에는 화면에 나오지 않아요.

1. `build.py`의 `POLICY`에서 켤 항목에 시작 날짜를 넣어요 (`"ads": "2026-11-05"`). 날짜가 빌드한 날보다 뒤면 방침 맨 위에 "예정된 변경"이 먼저 나오고, 스크립트는 그날부터 들어가요(그날 다시 빌드·배포).
2. 방문 통계: Cloudflare Web Analytics 토큰을 `CF_ANALYTICS_TOKEN`에 넣어요. Pages 프로젝트의 Web Analytics 켜기로 Cloudflare가 직접 넣는 경우엔 토큰 없이 `POLICY["analytics"]`만 켜요.
3. 광고: 애드센스 `ca-pub-…`를 `ADSENSE_CLIENT`에 넣으면 광고 스크립트와 `site/ads.txt`가 생겨요. 애드센스 → 개인 정보 보호 및 메시지에서 유럽(EEA)·영국·스위스용 동의 메시지를 켜요(방침에 그렇게 적혀 있어요). 켜기 전에 방침의 브라우저 쿠키 메뉴 이름이 지금도 맞는지 확인해요.
4. 제휴 링크: 링크 옆에 "제휴" 표시를 꼭 넣어요(방침과 사이트 소개에 그렇게 적혀 있어요).
5. 스위치가 꺼져 있는데 토큰이나 `ca-pub`를 넣으면 빌드가 멈춰요. 방침보다 스크립트가 먼저 나가는 일을 막기 위해서예요.

지금 켜진 것: 방문 통계 (2026-10-28부터, 토큰은 build.py에 직접 넣는 방식). Pages 프로젝트 설정의 Web Analytics 자동 켜기는 쓰지 않아요. 같이 켜면 스크립트가 두 번 들어가요.

## 로그인 · 동기화 · 후기 (Cloudflare Pages Functions + D1)

- 서버 코드: `functions/api/*` (Cloudflare Pages가 GitHub에서 자동 배포), 공용 코드 `server/lib.js`, `server/oauth.js`.
- 화면: `src/page.html`의 `login · sync · reviews` 부분. `/api/config`가 `{app: "vietnamguide", providers: [...]}`를 돌려줄 때만 로그인 버튼과 후기 버튼이 보여요. 키를 넣기 전이나 Claude 페이지·파일로 열 때는 숨겨져요.
- Cloudflare 설정 (Workers & Pages → vietnamguide → Settings)
  - Bindings: D1 database, 이름 `DB` → `vietnamguide-db` (표는 처음 요청 때 자동으로 만들어져요)
  - Variables and Secrets (Encrypt): `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` / `KAKAO_REST_API_KEY`(+ Client Secret을 켰다면 `KAKAO_CLIENT_SECRET`) / `NAVER_CLIENT_ID`, `NAVER_CLIENT_SECRET` / 관리자 회원 id를 쉼표로 `ADMIN_USER_IDS` (관리자는 남의 후기도 지울 수 있어요. 내 id는 로그인 후 `/api/me`에서 확인)
- 로그인 앱의 Redirect/Callback URL: `https://vietnamguide.pages.dev/api/auth/<google|kakao|naver>/callback`. 도메인을 바꾸면 새 주소를 추가로 등록해요.
- 저장하는 정보: 로그인 서비스 회원 번호, 닉네임, 동기화 기록(북마크·메모·체크리스트·단어장), 후기·신고. 이름·이메일·전화번호·사진은 저장하지 않아요. 구글은 `openid` 범위만 요청하고, 카카오·네이버 동의항목도 고르지 않아도 돼요(고를 수밖에 없으면 최소 1개만). 닉네임은 처음에 `여행자1234`처럼 무작위로 정하고, 후기에 실명이 드러나지 않게 해요. 바꾸면 `src/pages/privacy.html`도 같이 고쳐요.
- 로그인 창에서 "만 14세 이상"을 체크해야 로그인 버튼이 넘어가요(개인정보 보호법 제22조의2).
- 여행 후기 탭(`reviews`): 서버(`/api/config`)가 로그인 수단을 하나 이상 알려 줄 때만 탭이 보여요. 여행기(`/api/stories`, 표 `stories`), 장소 후기 모아보기(`/api/reviews?feed=1`), 사진(`/api/photos`).
- 사진: 화면에서 1280px 이하로 줄여 WebP(안 되면 JPEG)로 다시 저장해서 올리고, 서버(`server/photos.js`)가 EXIF·XMP·IPTC를 한 번 더 지워요. 저장 위치는 R2 버킷 바인딩 `PHOTOS`가 있으면 R2, 없으면 D1 표 `photo_parts`(base64를 90KB씩 나눠서, D1 문장 하나가 100KB를 넘지 않게). D1 무료 용량은 500MB라 사진이 수천 장을 넘으면 R2(무료 10GB, 결제 수단 등록 필요)를 만들어 바인딩하면 돼요. 새 사진부터 R2에 저장되고 예전 사진은 D1에서 그대로 보여요.
- 닉네임: 2~20자, 대소문자·앞뒤 공백을 무시하고 다른 사람과 같으면 안 돼요(DB의 `users_nickname` 고유 인덱스, `MIGRATIONS` 2번이 예전 중복을 먼저 정리). 운영자로 보일 수 있는 이름(운영자·관리자·admin 등, `server/lib.js`의 `RESERVED`)은 막아요. 내 계정 창에서 `GET /api/me?check=이름`으로 바로 확인해 보여 줘요. 새 회원 이름 `여행자####`도 겹치지 않게 골라요.
- 여행기 댓글: `/api/comments`(표 `comments`, 신고 `comment_reports`). 누구나 읽고 로그인하면 써요. 하루 30개, 2~500자, 신고 3번이면 숨김, 본인·관리자만 삭제. 여행기를 지우거나 탈퇴하면 댓글도 지워져요.
- 장소 후기에도 사진을 4장까지 붙일 수 있어요(`reviews.photos`, `photos.review_id`). 이미 있는 표에 칸을 더할 때는 `server/lib.js`의 `MIGRATIONS` 끝에 덧붙여요(첫 요청 때 한 번 실행되고 `meta` 표에 번호가 남아요).
- 제한: 여행기 하루 5개, 사진 하루 40장, 여행기 하나에 사진 6장·장소 후기 하나에 4장, 사진 1장 1.2MB. 신고 3번이면 숨김. 관리자(`ADMIN_USER_IDS`)는 남의 여행기도 지울 수 있어요.
- 로컬 테스트: `node tools/dev_server.mjs 8788` → http://localhost:8788 (D1 대신 node:sqlite, 가짜 구글·카카오·네이버. 코드 값이 그대로 사용자 id가 돼요)
- Travel card table (Nov 2026): 여행 준비 → 트래블카드 비교 (`TRAVEL_CARDS`, `CARD_PICKS`, `CARD_SOURCES`, `cardCmp()`). Seven cards, checked 2026-11-06 (`CARD_CHECKED`). Card terms change often: re-check every cell against the sources and bump the date when editing. Woori's VND support was not confirmed, so that cell says to check the app. No affiliate links.
- 여행 준비 sections (Nov 2026): the tab shows one section at a time, picked from `PREP_VIEWS` (입국·세관, 현지 생활, 환전·카드, 날씨·옷차림, 체크리스트, 내 노트) with a 다음 button at the bottom. The choice is remembered (`prepView`), `#prep-money` style hashes open a section, and search keywords in `TAB_KEYS['prep-…']` open the matching section.
- Store app (Nov 2026): see `app/README.md`. `build.py` also writes `app/www` (APP mode), and GitHub Actions builds Android (test APK + Play bundle) and iOS (simulator check, or TestFlight upload once the App Store Connect secrets exist).
- Hero scene (Nov 2026): `buildRiver(w, h, dpr, night)` paints the picture once into an offscreen canvas and `paintFrame()` adds the moving parts about 30 times a second while the hero is visible (none with reduced motion). Both themes show Hội An seen across the Thu Bồn river, like the riverside photos: yellow two-storey houses on the far bank (on land, behind a stone embankment and a promenade with trees, people and strings of lanterns), the town mirrored in the water, big wooden boats in the near corners (`drawSampan`: painted band, bow eye, passengers in life jackets, a lantern frame or bamboo roof, a boatman in a conical hat working the oar) and smaller boats moored along the embankment. Light theme = morning (cumulus clouds, sun, birds, glitter). Dark theme = full-moon night: lit windows and lantern shops, glowing lanterns (`duskCol()` darkens the day colours), and paper lotus candles drifting on the river. The earlier dusk street scene is in git history (before Nov 11 2026).
- 내 여행 노트 (Nov 2026): `state.trip = { hotels, plans, spend, memos }`, four tabs in `notesCard()` (숙소 with "기사님께 보여주기" per hotel, 예약·일정 sorted by date, 지출 in dong with won totals from `effRate()`, 메모 as separate cards, plus 전체 복사). Edits save on every keystroke (`noteEdit`, `store.set('trip')`); delete needs two taps (`state.noteArm`). Data helpers (`tripClean`, `tripOf`, `mergeTrip`) sit before `state`. The old `notes` key (`{ name, addr, memo }`) is no longer edited: it is read once and becomes the first hotel (`h-legacy`) and memo (`m-legacy`), and is still sent to the account so older pages keep working. `trip` syncs through `SYNC_KEYS`; the server cleans it in `server/trip.js` (same caps as `TRIP_MAX`: 10 stays, 40 bookings, 300 spending entries, 20 memos), and `functions/api/data.js` keeps the saved `trip` when an older page saves without one. Change a cap in both places. 예약·일정 and 지출 tabs need a login (`noteLocked()`, `NOTE_LOCKED`): only when `auth.providers` has a login and `/api/me` has answered (`auth.checked`) and nobody is logged in, so the store apps (`APP`, no login), a server without login, offline and the Claude preview stay open. A locked tab shows `noteLockPanel()` with a login button (`data-action="account"`); the lists stay in storage and 전체 복사 leaves them out. In 지출 the day is picked with 오늘 / 어제 / 그저께 buttons or the date box (`spendDateUi()` keeps the label and buttons in step without a redraw), and the list has one button per day with entries (`state.noteDay`) instead of a long scroll. It is a UI nudge, not access control. If `about.html` / `privacy.html` text about what needs a login changes, add a line to the 방침의 변경 list in `privacy.html` and bump `PRIVACY_REVISED` / `ABOUT_REVISED` in `build.py`.
