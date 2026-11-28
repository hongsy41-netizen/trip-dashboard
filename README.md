# Trip Dashboard

출장 일정·날씨·현지 정보를 한 곳에서 보는 개인 대시보드입니다.
Next.js(App Router) 정적 export 결과물을 GitHub Pages에 배포합니다.

- 대시보드: `/`
- 출장 목록: `/trips`
- 출장 상세: `/trips/<slug>`

## 로컬 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 정적 export → ./out
```

## 배포

`main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 빌드 후 GitHub Pages로 배포합니다.

- 저장소 Settings → Pages → Source: **GitHub Actions**
- 프로젝트 사이트이므로 CI에서 `BASE_PATH=/<repo-name>`을 주입합니다.
  로컬에서는 비어 있으므로 루트 경로로 동작합니다.

## 출장 추가 / 수정

모든 콘텐츠는 [`lib/trips.ts`](lib/trips.ts)의 `trips` 배열에서 관리합니다.
항목을 추가하면 목록과 상세 페이지가 자동 생성됩니다(`generateStaticParams`).

```ts
{
  slug: "wuxi-2026-11",
  destinationKo: "우시",
  destinationLocal: "无锡",
  startDate: "2026-11-29",
  endDate: undefined,          // 미정이면 생략
  status: "upcoming",
  purpose: "...",
  weather: { headline, source, days[], alerts[] },
  places: [{ role: "hotel" | "partner" | "airport" | "station", ... }],
  timeline: [{ date, label, draft?, items[] }],
  checklist: [{ id, label, detail?, category: "서류" | "장비" | "건강" | "업무" }],
  notes: [{ title, icon, items[] }],
  links: [{ label, href, note? }],
}
```

## 구조

```
app/
  page.tsx                 대시보드 (다음 출장 요약)
  trips/page.tsx           출장 목록
  trips/[slug]/page.tsx    출장 상세
components/
  ui.tsx                   Card / SectionTitle / Badge / Stat
  countdown.tsx            D-day 계산 (클라이언트)
  checklist.tsx            체크리스트 + localStorage 저장
  weather-icon.tsx         날씨 아이콘
lib/trips.ts               출장 데이터 + 타입
```

## 참고

- 체크리스트 상태는 브라우저 localStorage에만 저장됩니다(서버 전송 없음).
- 날씨는 현지 공식 발표(우시시 기상대) 기준이며 수시로 변동될 수 있습니다.
