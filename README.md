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

GitHub Pages **gh-pages 브랜치** 배포를 사용합니다 (Actions 불필요).

- 사이트: https://hongsy41-netizen.github.io/trip-dashboard/
- 저장소 Settings → Pages → Source: **Deploy from a branch** / `gh-pages` / `/`

배포는 로컬에서 빌드한 뒤 `gh-pages` 브랜치로 push 합니다:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1
```

스크립트가 `BASE_PATH=/trip-dashboard`로 빌드하고 `out/`을 `gh-pages`에 올립니다.
로컬 개발(`npm run dev`)에서는 `BASE_PATH`가 비어 있어 루트 경로로 동작합니다.

> 참고: GitHub Actions로 전환하려면 `docs/deploy-actions.yml.example`을
> `.github/workflows/deploy.yml`로 옮기고 `gh auth refresh -s workflow`로
> 토큰에 `workflow` 스코프를 추가한 뒤 push 하세요.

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
scripts/deploy.ps1         gh-pages 배포 스크립트
docs/deploy-actions.yml.example  Actions 방식으로 전환할 때 참고
private/details.md         실제 숙소·협력사 정보 (gitignore, 커밋 금지)
```

## 공개 범위

이 저장소는 **public** 입니다. 따라서 `lib/trips.ts`에는 마스킹된 값만 넣습니다.

| 항목 | 공개 값 (trips.ts) | 실제 값 (private/details.md) |
|---|---|---|
| 숙소 | `숙소 (신우구 비즈니스 호텔)` | 호텔명·주소·전화 |
| 협력사 | `고객사 A · 우시 R&D센터` | 회사명·법인명·주소·전화 |
| 항공편명 | `MU ****` | MU2990 / MU2989 |
| 상대사 재무 | (없음) | 매출·상장 정보 |

`private/` 디렉터리는 `.gitignore`로 제외되어 있습니다.

## 참고

- 체크리스트 상태는 브라우저 localStorage에만 저장됩니다(서버 전송 없음).
- 날씨는 현지 공식 발표(우시시 기상대) 기준이며 수시로 변동될 수 있습니다.
