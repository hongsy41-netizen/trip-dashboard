import type { ReactNode } from "react";
import { Badge, Card } from "@/components/ui";
import { GolfRouteMap } from "@/components/golf-route-map";
import {
  formatKoreanDate,
  type GolfGuide,
  type GolfPlan,
  type GolfRound,
  type JapanesePhrase,
} from "@/lib/trips";
import type { GolfCourseMap } from "@/lib/yukuhashi-map";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-2.5">
      <dt className="w-14 shrink-0 font-semibold text-slate-500">{label}</dt>
      <dd className="min-w-0 text-slate-700">{children}</dd>
    </div>
  );
}

function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function RoundCard({ round, map }: { round: GolfRound; map?: GolfCourseMap }) {
  const confirmed = round.status !== "pending";

  return (
    <div className="rounded-xl border border-line bg-panel-2 px-4 py-4 sm:px-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-base font-bold text-slate-900">
          {formatKoreanDate(round.date)}
        </p>
        <Badge tone={confirmed ? "mint" : "amber"}>
          {confirmed ? "예약 확정" : "오픈 대기"}
        </Badge>
      </div>

      <h4 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
        {round.course}
      </h4>

      <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
        내비 · 표지판용 일본어
      </p>
      <p className="mt-0.5 text-lg font-semibold text-slate-800" lang="ja">
        {round.courseLocal}
      </p>
      {round.addressLocal ? (
        <p className="mt-1 text-sm leading-relaxed text-slate-600">
          {round.addressLocal}
        </p>
      ) : null}

      <div className="mt-3 flex flex-wrap gap-2">
        {round.mapQuery ? (
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              round.mapQuery,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-mint/40 hover:text-mint"
          >
            🗺️ 지도 열기
          </a>
        ) : null}
        {round.phone ? (
          <a
            href={telHref(round.phone)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-mint/40 hover:text-mint"
          >
            📞 {round.phone}
          </a>
        ) : null}
      </div>

      {map ? (
        <div className="mt-3 overflow-hidden rounded-xl border border-line bg-white">
          <div className="border-b border-line bg-panel-2/60 px-3.5 py-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              호텔 출발 경로
            </p>
            <p className="font-semibold text-slate-800">
              🏨 호텔 루트-인 유쿠하시 → ⛳ {map.course}
            </p>
          </div>
          <GolfRouteMap course={map} />
          <dl className="grid grid-cols-2 gap-x-3 gap-y-2 border-t border-line px-3.5 py-3">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                거리
              </dt>
              <dd className="mt-0.5 font-mono text-xl font-bold text-slate-900">
                {map.distanceLabel}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                자동차 소요시간
              </dt>
              <dd className="mt-0.5 font-mono text-xl font-bold text-slate-900">
                {map.timeLabel}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                도로 안내
              </dt>
              <dd className="mt-0.5 text-base leading-relaxed text-slate-700">
                {map.roadLabel}
              </dd>
              {map.roadNote ? (
                <dd className="mt-1 text-slate-500">{map.roadNote}</dd>
              ) : null}
            </div>
          </dl>
          <div className="border-t border-line px-3.5 py-3">
            <a
              href={map.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-sky px-4 text-base font-bold text-white transition-colors hover:bg-sky/90"
            >
              🚗 폰 구글맵 내비 시작
            </a>
            <p className="mt-2 text-center text-slate-600">
              누르면 폰에 설치된 <strong className="font-bold text-slate-900">구글맵 내비게이션</strong>이{" "}
              <strong className="font-bold text-slate-900">호텔 → {map.course}</strong>로 바로
              시작됩니다. 차량 내비는 보조로만 쓰세요.
            </p>
          </div>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3 rounded-xl border border-line bg-white px-3.5 py-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            티오프
          </p>
          <p className="mt-0.5 font-mono text-3xl font-bold text-slate-900">
            {round.teeTime}
          </p>
          <p className="mt-0.5 text-sm text-slate-600">
            {round.start ? `${round.start} 스타트 · 4인` : "오전 티오프 · 4인 (예정)"}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            1인 요금
          </p>
          <p className="mt-0.5 font-mono text-lg font-bold text-slate-900">
            {round.pricePerPerson}
          </p>
          {round.priceTotal ? (
            <p className="mt-0.5 text-sm text-slate-600">{round.priceTotal}</p>
          ) : null}
        </div>
      </div>

      <dl className="mt-3 space-y-2 border-t border-line pt-3 text-sm">
        <Row label="플랜">
          <span className="font-semibold text-slate-800">{round.plan}</span>
          {round.planLocal ? (
            <span className="mt-0.5 block text-sm text-slate-600" lang="ja">
              {round.planLocal}
            </span>
          ) : null}
        </Row>
        <Row label="결제">{round.payment}</Row>
        {round.drive ? <Row label="이동">{round.drive}</Row> : null}
        <Row label="예약">
          {round.bookingRef ? (
            <span className="font-mono font-semibold">{round.bookingRef}</span>
          ) : (
            <span className="text-amber">미정 — 3월 티타임 오픈 후 발급</span>
          )}
        </Row>
        <Row label="취소">
          <span className={confirmed ? "text-mint" : "text-amber"}>
            {round.cancellation}
          </span>
        </Row>
      </dl>

      {round.notes?.length ? (
        <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
          {round.notes.map((note) => (
            <li key={note} className="flex gap-2 text-sm leading-relaxed text-slate-600">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function GolfSection({
  plan,
  courseMaps,
}: {
  plan: GolfPlan;
  courseMaps?: GolfCourseMap[];
}) {
  const confirmed = plan.rounds.filter((round) => round.status !== "pending").length;
  const pending = plan.rounds.length - confirmed;

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-panel-2/60 px-5 py-4">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-white text-xl">
            ⛳
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mint">
              Golf
            </p>
            <h3 className="mt-0.5 text-lg font-bold text-slate-900">{plan.summary}</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{plan.tip}</p>
          </div>
        </div>
        <Badge tone="mint">
          {confirmed}라운드 확정
          {pending ? ` · ${pending}라운드 대기` : ""}
        </Badge>
      </div>

      <div className="grid gap-3 p-5 lg:grid-cols-2">
        {plan.rounds.map((round) => (
          <RoundCard
            key={`${round.date}-${round.teeTime}`}
            round={round}
            map={courseMaps?.find((item) => item.course === round.course)}
          />
        ))}
      </div>

      <p className="border-t border-line bg-panel-2/40 px-5 py-3 text-[11px] leading-relaxed text-slate-500">
        {plan.source}
      </p>
    </Card>
  );
}

export function GolfGuideSection({ guide }: { guide: GolfGuide }) {
  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-white text-xl">
          📋
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mint">
            How it works
          </p>
          <h3 className="mt-0.5 text-lg font-bold text-slate-900">{guide.title}</h3>
        </div>
      </div>

      <p className="mt-3 rounded-xl border border-line bg-panel-2 px-4 py-3 text-sm leading-relaxed text-slate-700">
        {guide.intro}
      </p>

      <ol className="mt-4 space-y-3">
        {guide.steps.map((step) => (
          <li key={step.no} className="flex gap-3">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mint/10 font-mono text-sm font-bold text-mint">
              {step.no}
            </span>
            <div className="min-w-0">
              <p className="text-base font-semibold text-slate-900">{step.title}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                {step.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>

      {guide.cautions.length ? (
        <ul className="mt-4 space-y-2 rounded-xl border border-amber/25 bg-amber/5 px-4 py-3">
          {guide.cautions.map((caution) => (
            <li key={caution} className="flex gap-2 text-sm leading-relaxed text-slate-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
              <span>{caution}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </Card>
  );
}

export function GolfPhraseSection({ phrases }: { phrases: JapanesePhrase[] }) {
  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-white text-xl">
          🗣️
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mint">
            Japanese
          </p>
          <h3 className="mt-0.5 text-lg font-bold text-slate-900">
            현장에서 바로 보여줄 일본어 한마디
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            파파고와 함께 쓰세요 — 문장을 크게 띄워 보여주면 됩니다.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {phrases.map((phrase) => (
          <div
            key={phrase.jp}
            className="rounded-xl border-2 border-line bg-white px-4 py-3.5"
          >
            <p className="text-sm font-medium text-slate-500">{phrase.when}</p>
            <p className="mt-1 text-xl font-bold leading-snug text-slate-900" lang="ja">
              {phrase.jp}
            </p>
            <p className="mt-1 text-base font-semibold text-mint">{phrase.ko}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function GolfMorningTips({ tips }: { tips: { title: string; items: string[] } }) {
  return (
    <Card className="p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-white text-xl">
          🧥
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mint">
            Morning tips
          </p>
          <h3 className="mt-0.5 text-lg font-bold text-slate-900">{tips.title}</h3>
        </div>
      </div>

      <ul className="mt-4 space-y-2.5">
        {tips.items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-700">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
