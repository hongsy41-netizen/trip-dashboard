import { Badge, Card } from "@/components/ui";
import type { AtmGuide, AtmLocation } from "@/lib/trips";

type Step = { no: string; title: string; detail: string };

function StepList({ steps }: { steps: Step[] }) {
  return (
    <ol className="space-y-2.5">
      {steps.map((step) => (
        <li
          key={step.no}
          className="flex items-start gap-3 rounded-xl border border-line bg-white px-3.5 py-3"
        >
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mint/10 font-mono text-base font-bold text-mint">
            {step.no}
          </span>
          <span className="min-w-0">
            <span className="block text-base font-bold text-slate-900">
              {step.title}
            </span>
            <span className="mt-0.5 block text-sm leading-relaxed text-slate-700">
              {step.detail}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function LocationCard({ spot }: { spot: AtmLocation }) {
  return (
    <div
      className={`rounded-xl border px-4 py-4 sm:px-5 ${
        spot.primary
          ? "border-mint/40 bg-mint/5"
          : "border-line bg-panel-2"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        {spot.primary ? <Badge tone="mint">도착 직후 추천</Badge> : null}
        <Badge tone="neutral">🕒 {spot.hours}</Badge>
        {spot.atmCount ? (
          <Badge tone="sky">세븐은행 ATM {spot.atmCount}</Badge>
        ) : null}
        <span className="text-sm font-semibold text-slate-700">
          🚶 {spot.access}
        </span>
      </div>

      <h4 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
        {spot.name}
      </h4>
      {spot.nameLocal ? (
        <p className="mt-0.5 text-base font-semibold text-slate-700" lang="ja">
          {spot.nameLocal}
        </p>
      ) : null}

      <p className="mt-2 text-sm leading-relaxed text-slate-700">{spot.address}</p>
      <p className="mt-2 text-sm leading-relaxed text-slate-700">{spot.note}</p>

      <a
        href={spot.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 text-base font-bold text-slate-800 transition-colors hover:border-mint/40 hover:text-mint"
      >
        🗺️ 지도 열기
      </a>

      {spot.officialUrl ? (
        <a
          href={spot.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1.5 inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-mint/25 bg-mint/5 px-4 text-sm font-semibold text-mint transition-colors hover:border-mint/50"
        >
          세븐은행 공식 점포 정보 ↗
        </a>
      ) : null}
    </div>
  );
}

export function AtmSection({ guide }: { guide: AtmGuide }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-panel-2/60 px-5 py-4">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-white text-xl">
            🏧
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mint">
              Cash · ATM
            </p>
            <h3 className="mt-0.5 text-xl font-bold text-slate-900">
              {guide.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {guide.summary}
            </p>
          </div>
        </div>
        <Badge tone="mint">세븐은행 ATM</Badge>
      </div>

      {/* 한 줄 규칙 */}
      <div className="border-b border-line bg-amber/5 px-5 py-4">
        <p className="text-xl font-bold leading-snug text-slate-900">
          {guide.rule.title}
        </p>
        <p className="mt-1 text-sm font-semibold leading-relaxed text-amber">
          {guide.rule.detail}
        </p>
      </div>

      {/* 얼마를 뽑을까 */}
      <div className="border-b border-line p-5">
        <h4 className="text-lg font-bold text-slate-900">
          {guide.cashPlan.title}
        </h4>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">
          {guide.cashPlan.intro}
        </p>

        <p className="mt-3 rounded-xl border border-mint/25 bg-mint/5 px-4 py-3 text-sm font-semibold leading-relaxed text-slate-800">
          💳 {guide.cashPlan.cardNote}
        </p>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {guide.cashPlan.options.map((option) => (
            <div
              key={option.id}
              className={`rounded-xl px-4 py-4 ${
                option.emphasis
                  ? "border-2 border-mint/40 bg-mint/5"
                  : "border border-line bg-panel-2"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone={option.emphasis ? "mint" : "neutral"}>
                  {option.label}
                </Badge>
                {option.emphasis ? (
                  <span className="text-[11px] font-semibold text-mint">
                    카드 미사용 가정
                  </span>
                ) : null}
              </div>

              <p className="mt-2 text-base font-bold text-slate-900">
                {option.headline}
              </p>
              <p className="mt-2 text-xl font-bold leading-snug text-slate-900">
                {option.perPerson}
              </p>
              <p className="mt-1 font-mono text-sm font-bold text-mint">
                {option.groupTotal}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                {option.assumption}
              </p>

              <ul className="mt-2.5 space-y-1.5 border-t border-line pt-2.5">
                {option.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-3 rounded-xl border border-mint/25 bg-mint/5 px-4 py-3 text-sm font-semibold leading-relaxed text-slate-800">
          💡 {guide.cashPlan.tip}
        </p>
        <p className="mt-2 rounded-xl border border-amber/25 bg-amber/5 px-4 py-3 text-sm leading-relaxed text-slate-700">
          💳 {guide.cashPlan.carNote}
        </p>
      </div>

      {/* 추천 / 피할 ATM */}
      <div className="grid gap-3 border-b border-line p-5 sm:grid-cols-2">
        <div className="rounded-xl border border-mint/30 bg-mint/5 px-4 py-4">
          <p className="flex items-center gap-2 text-base font-bold text-mint">
            <span aria-hidden="true">⭕</span> {guide.recommended.title}
          </p>
          <ul className="mt-2.5 space-y-2">
            {guide.recommended.points.map((point) => (
              <li
                key={point}
                className="flex gap-2.5 text-sm leading-relaxed text-slate-700"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-rose/30 bg-rose/5 px-4 py-4">
          <p className="flex items-center gap-2 text-base font-bold text-rose">
            <span aria-hidden="true">✕</span> {guide.avoid.title}
          </p>
          <ul className="mt-2.5 space-y-2">
            {guide.avoid.points.map((point) => (
              <li
                key={point}
                className="flex gap-2.5 text-sm leading-relaxed text-slate-700"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 토스 한도 + 출국 전 설정 */}
      <div className="border-b border-line p-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h4 className="text-lg font-bold text-slate-900">{guide.toss.title}</h4>
          <span className="rounded-lg border border-mint/30 bg-mint/10 px-3 py-1.5 font-mono text-base font-bold text-mint">
            {guide.toss.limit}
          </span>
        </div>
        <ul className="mt-3 space-y-2">
          {guide.toss.points.map((point) => (
            <li
              key={point}
              className="flex gap-2.5 text-sm leading-relaxed text-slate-700"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-base font-bold text-slate-900">
          {guide.toss.setupTitle}
        </p>
        <div className="mt-2.5">
          <StepList steps={guide.toss.setup} />
        </div>
      </div>

      {/* ATM 화면 순서 */}
      <div className="border-b border-line bg-panel-2/40 p-5">
        <h4 className="text-lg font-bold text-slate-900">{guide.screen.title}</h4>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">
          {guide.screen.intro}
        </p>
        <div className="mt-3">
          <StepList steps={guide.screen.steps} />
        </div>
        <p className="mt-3 rounded-xl border border-amber/30 bg-amber/10 px-4 py-3 text-base font-bold leading-relaxed text-slate-900">
          ⚠️ {guide.screen.warning}
        </p>
      </div>

      {/* 위치 */}
      <div className="p-5">
        <h4 className="text-lg font-bold text-slate-900">
          {guide.locationsTitle}
        </h4>
        <div className="mt-3 grid gap-3 lg:grid-cols-2">
          {guide.locations.map((spot) => (
            <LocationCard key={spot.id} spot={spot} />
          ))}
        </div>
      </div>

      <p className="border-t border-line bg-panel-2/40 px-5 py-3 text-[11px] leading-relaxed text-slate-500">
        {guide.source}
      </p>
    </Card>
  );
}
