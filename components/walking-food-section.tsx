import type { ReactNode } from "react";
import { Badge, Card } from "@/components/ui";
import type { WalkingFoodGuide, WalkingRestaurant } from "@/lib/trips";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-2.5">
      <dt className="w-16 shrink-0 font-semibold text-slate-500">{label}</dt>
      <dd className="min-w-0 text-slate-700">{children}</dd>
    </div>
  );
}

function RestaurantCard({ spot }: { spot: WalkingRestaurant }) {
  return (
    <div className="rounded-xl border border-line bg-panel-2 px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Badge tone="mint">🚶 {spot.walkLabel}</Badge>
        {spot.rating ? (
          <span className="text-sm font-semibold text-slate-700">
            ★ {spot.rating}
            {spot.reviews ? (
              <span className="ml-1 font-normal text-slate-500">({spot.reviews})</span>
            ) : null}
          </span>
        ) : null}
      </div>

      <h4 className="mt-2 text-xl font-bold tracking-tight text-slate-900">
        {spot.name}
      </h4>
      <p className="mt-0.5 text-base font-semibold text-slate-700" lang="ja">
        {spot.nameLocal}
      </p>
      <p className="mt-0.5 text-sm text-slate-600">{spot.cuisine}</p>

      <dl className="mt-3 space-y-2 rounded-xl border border-line bg-white px-3.5 py-3 text-sm">
        {spot.hours ? <Row label="영업시간">{spot.hours}</Row> : null}
        {spot.closed ? (
          <Row label="휴무">
            <span className="font-semibold text-slate-800">{spot.closed}</span>
          </Row>
        ) : null}
        {spot.openDuringStay ? (
          <Row label="체류 중">
            <span className="font-semibold text-mint">{spot.openDuringStay}</span>
          </Row>
        ) : null}
      </dl>

      {spot.badges?.length ? (
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {spot.badges.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-amber/25 bg-amber/5 px-2.5 py-1 text-[11px] font-semibold text-amber"
            >
              {badge}
            </span>
          ))}
        </div>
      ) : null}

      <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{spot.note}</p>

      <div className="mt-3 border-t border-line pt-3">
        <p className="text-sm leading-relaxed text-slate-600" lang="ja">
          {spot.addressLocal}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          <a
            href={spot.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-mint/40 hover:text-mint"
          >
            🗺️ 지도 열기
          </a>
        </div>
      </div>
    </div>
  );
}

export function WalkingFoodSection({ guide }: { guide: WalkingFoodGuide }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-panel-2/60 px-5 py-4">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-white text-xl">
            🍽️
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mint">
              Dining
            </p>
            <h3 className="mt-0.5 text-lg font-bold text-slate-900">{guide.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {guide.summary}
            </p>
          </div>
        </div>
        <Badge tone="mint">도보 1~10분</Badge>
      </div>

      <ul className="space-y-2 border-b border-line bg-white px-5 py-4">
        {guide.tips.map((tip) => (
          <li key={tip} className="flex gap-2.5 text-sm leading-relaxed text-slate-700">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
            <span>{tip}</span>
          </li>
        ))}
      </ul>

      <div className="grid gap-3 p-5 lg:grid-cols-2">
        {guide.spots.map((spot) => (
          <RestaurantCard key={spot.id} spot={spot} />
        ))}
      </div>

      <p className="border-t border-line bg-panel-2/40 px-5 py-3 text-[11px] leading-relaxed text-slate-500">
        {guide.source}
      </p>
    </Card>
  );
}
