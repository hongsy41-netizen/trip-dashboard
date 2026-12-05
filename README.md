# Trip Dashboard

여행·출장 일정·예약·비용을 한 곳에서 보는 개인 대시보드입니다.
Next.js(App Router) 정적 export 결과물을 GitHub Pages에 배포합니다.

- 대시보드: `/`
- 여행·출장 목록: `/trips`
- 상세: `/trips/<slug>` (항공·숙소·렌터카·비용·엔화 ATM·러닝 코스 지도·맛집 지도)

## 로컬 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 정적 export → ./out
```

## 배포

GitHub Pages **gh-pages 브랜치** 배포를 사용합니다 (Actions 불필요).

- 사이트: https://hongsy41-netizen.github.io/trip-dashboard/
- 저장소 Settings → Pages → Source: **Deploy from a branch** / `gh-pages` / `/`

배포는 로컬에서 빌드한 뒤 `gh-pages` 브랜치로 push 합니다:

```bash
# Linux/macOS
BASE_PATH=/trip-dashboard npm run build
cd out && git init -b gh-pages && git add -A && git commit -m "deploy" \
  && git remote add origin https://github.com/hongsy41-netizen/trip-dashboard.git \
  && git push -f origin gh-pages
```

```powershell
# Windows
powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1
```

`BASE_PATH=/trip-dashboard`로 빌드해 `out/`을 `gh-pages`에 올립니다.
로컬 개발(`npm run dev`)에서는 `BASE_PATH`가 비어 있어 루트 경로로 동작합니다.

> 참고: GitHub Actions로 전환하려면 `docs/deploy-actions.yml.example`을
> `.github/workflows/deploy.yml`로 옮기고 `gh auth refresh -s workflow`로
> 토큰에 `workflow` 스코프를 추가한 뒤 push 하세요.

## 여행·출장 추가 / 수정

모든 콘텐츠는 [`lib/trips.ts`](lib/trips.ts)의 `trips` 배열에서 관리합니다.
항목을 추가하면 목록과 상세 페이지가 자동 생성됩니다(`generateStaticParams`).

```ts
{
  slug: "wuxi-2026-11",
  destinationKo: "우시",
  destinationLocal: "无锡",
  startDate: "2026-11-29",
  endDate: "2026-12-02",       // 미정이면 생략
  status: "upcoming",
  purpose: "...",
  weather: { headline, source, days[], alerts[] },
  places: [{ role: "hotel" | "partner" | "airport" | "station" | "food", ... }],
  timeline: [{ date, label, draft?, items[] }],
  checklist: [{ id, label, detail?, category: "서류" | "운전" | "골프" | "장비" | "건강" | "결제" | "업무" }],
  notes: [{ title, icon, items[] }],
  links: [{ label, href, note? }],
  running: {                    // 선택 항목
    hotel: { name, coords }, sunrise, summary, tips[],
    courses: [{ id, label, name, nameLocal?, color, distance, access, note,
                closed, route: [lat, lng][], legs[], elevation[], elevationGain,
                elevationMin, elevationMax }],
  },
  food: {                       // 선택 항목
    hotel: { name, coords }, summary, tips[], source,
    spots: [{ id, no, name, nameLocal, cuisine, area: "hotel" | "wanda" |
              "software" | "downtown", areaLabel, addressLocal?, coords,
              walkMin, driveMin, distanceLabel, price, rating?, hours?,
              menus: [{ ko, local? }], tags[], note, mapQuery, approx? }],
  },
}
```

### 숙소·렌터카·비용 섹션 (선택)

여행(`kind: "leisure"`)처럼 숙소·렌터카·비용 정산을 따로 보여 줘야 할 때는 다음 필드를 씁니다.
없으면 해당 섹션이 그대로 빠집니다.

```ts
kind: "business" | "leisure",   // 목록·상세의 "출장"/"여행" 표기
lodging: { name, nameLocal?, bookingRef?, addressLocal, addressEn?, phone,
           checkIn, checkOut, nights, rooms, roomDetail, breakfast,
           cancellation, payment, localTax, parking?, access?, mapQuery?, notes? },
car: { company, bookingRef?, carClass, transmission?, seats?, luggageNote?,
       pickup, dropoff, branch: { name, nameLocal?, hours, phone, address, access, mapQuery? },
       extras: [{ label, detail? }],
       insurance: { name, coverage[], caution },
       payment: { prepaid, onsite, total, deposit? }, cancellation,
       documents: [{ icon, label, detail }] },
costs: { prepaid: [{ label, amount, note? }], onsite: [{ label, amount, note? }],
         prepaidTotal, onsiteTotal, grandTotal, perPerson,
         excluded[], source, onsiteNote? },
golf: {                       // 선택 항목
  summary, tip, source,
  rounds: [{ date, course, courseLocal?, addressLocal?, phone?, teeTime, start?: "OUT" | "IN",
             plan, planLocal?, pricePerPerson, priceTotal?, payment, bookingRef?,
             drive?, cancellation, notes?[], mapQuery?, status?: "confirmed" | "pending" }],
  guide?: { title, intro, steps[{ no, title, detail }], cautions[] },
  phrases?: [{ jp, ko, when }],
  morningTips?: { title, items[] },
},
walkingFood: {                // 선택 항목 — 호텔 도보권 식당
  title, summary, tips[], source,
  spots: [{ id, name, nameLocal, cuisine, walkLabel, rating?, reviews?, hours?,
            closed?, openDuringStay?, badges?[], note, addressLocal, mapsUrl }],
},
atm: {                        // 선택 항목 — 엔화 현금·ATM 가이드
  title, summary,
  rule: { title, detail },
  recommended: { title, points[] }, avoid: { title, points[] },
  toss: { title, limit, points[], setupTitle,
          setup: [{ no, title, detail }] },
  screen: { title, intro, steps: [{ no, title, detail }], warning },
  locationsTitle,
  locations: [{ id, name, nameLocal?, address, hours, access, note, mapsUrl, primary? }],
  source,
},
```

낮은 비용·환불 조건처럼 돈이 걸린 값은 확정 메일 기준으로 적고, 엔화를 원화로
환산한 값은 "약"을 붙입니다(환율 변동). `tripPhase()`는 날짜로 진행 상태를 계산해
지난 여행이 홈의 NEXT TRIP으로 남지 않게 합니다.

### 맛집 지도

- 지도: `components/food-map.tsx` (Leaflet + Esri Light Gray, 클라이언트 전용).
  호텔(🏨)과 식당 번호 마커를 찍고, 이동권(`area`)에 따라 마커 색을 나눕니다
  (도보권 주황 · 완다플라자 초록 · 소프트웨어파크 파랑 · 시내 빨강).
- 기본 화면은 호텔 주변(`area !== "downtown"`)만 보여 주고, `시내까지 전체`를
  누르면 시내 맛집까지 포함해 다시 맞춤합니다.
- 카드(`components/food-section.tsx`)를 누르면 해당 마커로 확대되며 팝업에
  대표 메뉴·1인 가격이 열립니다.
- **좌표 주의**: 高德·구글 등 중국 지도 좌표는 GCJ-02라서 Esri/OSM(WGS-84)
  타일 위에 그대로 찍으면 약 500m 밀립니다. `food.spots[].coords`는 WGS-84로
  변환한 값을 넣습니다(변환 스크립트: WGS↔GCJ 표준식). 러닝 코스의
  `hotel.coords`(31.4905/120.3635)는 변환 전 값이라 맛집 지도의 호텔 좌표와
  약 500m 차이가 있습니다.

### 러닝 코스 지도

- 지도: Leaflet + Esri World Light Gray Base/Reference 타일을
  `components/run-course-map.tsx`에서 클라이언트 전용으로 초기화합니다(정적 export에서는
  `window` 접근을 피하려고 `useEffect` 안에서 동적 import).
- 다섯 코스 모두 호텔(풀만 우시 뉴 레이크, 31.4905/120.3635)에서 출발해 호텔로
  돌아오는 왕복·순환형입니다. ②~④는 호텔에서 4~5km를 이어 달려 공원 수변 步道로
  들어가는 구조라, 지도에도 선이 호텔에서 뻗어 나갔다 돌아옵니다.
- 코스 `route` 좌표는 OpenStreetMap 보행 라우팅(Valhalla `pedestrian`)으로 실제 보도·
  공원 길을 따라 추출했습니다(공개 OSRM 데모 서버는 `driving` 프로필만 제공).
  `legs`(km별 동선)로 출발/반환/복귀 마커와 진행 방향 화살표를 배치합니다.
- 고저도: `components/elevation-profile.tsx`의 SVG 차트. `elevation`은 코스 선을
  0.1km 간격으로 표본해 Open-Meteo 30m DEM 표고를 읽고 스무딩한 참고값(m)이며
  실제 측량값은 아닙니다.

## 구조

```
app/
  page.tsx                 대시보드 (다음 여행·출장 요약)
  trips/page.tsx           여행·출장 목록
  trips/[slug]/page.tsx    상세 (항공·숙소·렌터카·골프·비용·날씨·위치·맛집·러닝·일정)
components/
  ui.tsx                   Card / SectionTitle / Badge / Stat
  countdown.tsx            D-day 계산 (클라이언트)
  checklist.tsx            체크리스트 + localStorage 저장
  weather-icon.tsx         날씨 아이콘
  run-course-map.tsx       러닝 코스 지도 (Leaflet, 클라이언트)
  running-section.tsx      러닝 섹션 (코스 선택 상태 공유)
  food-map.tsx             맛집 지도 (Leaflet, 클라이언트)
  food-section.tsx         맛집 섹션 (지도 + 메뉴/가격 카드)
  booking-sections.tsx     숙소·렌터카·비용 정산 섹션
  golf-section.tsx         골프 라운드 섹션 (티오프·요금·취소 조건)
  walking-food-section.tsx 호텔 도보권 식당 섹션 (도보 시간·휴무·지도)
  elevation-profile.tsx    고저도 SVG 차트
lib/trips.ts               여행·출장 데이터 + 타입
scripts/deploy.ps1         gh-pages 배포 스크립트 (Windows)
docs/deploy-actions.yml.example  Actions 방식으로 전환할 때 참고
private/details.md         실제 방문처·연락처 정보 (gitignore, 커밋 금지)
```

## 공개 범위

이 저장소는 **public** 입니다. 따라서 `lib/trips.ts`에는 공개해도 되는 값만 넣습니다.

| 항목 | 공개 여부 | 비고 |
|---|---|---|
| 투숙 호텔·주소 | 공개 | 사용자가 직접 지정한 출장 숙소 |
| 항공편명 | 공개 | MU2990 / MU2989 |
| 방문 고객사 | 비공개 | `고객사 A`로 표기, 상호·주소·연락처는 `private/details.md` |
| 예약번호 | **끝 4자리만** | `****2900` / `****5443` / `****3444` |
| 일행 실명·생년월일 | **비공개** | "일행 4인"처럼 인원만 표기 |
| 여권번호·전화번호·계좌·자택 주소 | **절대 비공개** | 어떤 파일에도 커밋 금지 |

`private/` 디렉터리는 `.gitignore`로 제외되어 있습니다.

## 참고

- 체크리스트 상태는 브라우저 localStorage에만 저장됩니다(서버 전송 없음).
- 날씨는 Apple Weather 예보(Apple Weatherkit 자료 표기) 기준이며 수시로 변동될 수 있습니다.
- 지도 타일: © OpenStreetMap contributors, © CARTO. 러닝 코스 경로·고저도는 추정치입니다.
