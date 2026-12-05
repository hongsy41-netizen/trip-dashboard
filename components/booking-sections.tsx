import type { ReactNode } from "react";
import { Badge, Card } from "@/components/ui";
import type { CostSummary, LodgingInfo, RentalCar, RentalGuide } from "@/lib/trips";

function Fact({
  label,
  value,
  hint,
  tone = "plain",
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "plain" | "mint" | "amber";
}) {
  const valueTone =
    tone === "mint" ? "text-mint" : tone === "amber" ? "text-amber" : "text-slate-900";

  return (
    <div className="rounded-xl border border-line bg-panel-2 px-3.5 py-3">
      <p className="text-[11px] uppercase tracking-wider text-slate-500">{label}</p>
      <p className={`mt-1 text-sm font-semibold leading-snug ${valueTone}`}>{value}</p>
      {hint ? <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{hint}</p> : null}
    </div>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex gap-2">
      <dt className="w-16 shrink-0 text-slate-400">{label}</dt>
      <dd className="min-w-0 text-slate-600">{children}</dd>
    </div>
  );
}

export function LodgingSection({ lodging }: { lodging: LodgingInfo }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-panel-2/60 px-5 py-4">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-white text-lg">
            🏨
          </span>
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.18em] text-mint">Stay</p>
            <div className="mt-0.5 flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-bold text-slate-900">{lodging.name}</h3>
              {lodging.bookingRef ? (
                <Badge tone="neutral">예약 {lodging.bookingRef}</Badge>
              ) : null}
            </div>
            {lodging.nameLocal ? (
              <p className="mt-1 text-base font-semibold text-slate-700" lang="ja">
                <span className="mr-1.5 text-[11px] font-medium text-slate-500">
                  내비·표지판용
                </span>
                {lodging.nameLocal}
              </p>
            ) : null}
            <div className="mt-2.5 flex flex-wrap gap-2">
              {lodging.mapQuery ? (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    lodging.mapQuery,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-mint/40 hover:text-mint"
                >
                  🗺️ 지도 열기
                </a>
              ) : null}
              {lodging.phone ? (
                <a
                  href={`tel:${lodging.phone.replace(/[^\d+]/g, "")}`}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-mint/40 hover:text-mint"
                >
                  📞 {lodging.phone}
                </a>
              ) : null}
            </div>
            {lodging.access ? (
              <p className="mt-2 text-sm text-slate-500">{lodging.access}</p>
            ) : null}
          </div>
        </div>
        <Badge tone="mint">{lodging.nights}박</Badge>
      </div>

      <div className="grid gap-2.5 p-5 sm:grid-cols-2 lg:grid-cols-4">
        <Fact label="체크인" value={lodging.checkIn} hint="이후 입실" />
        <Fact label="체크아웃" value={lodging.checkOut} hint="이전 퇴실" />
        <Fact label="객실" value={lodging.rooms} hint={lodging.roomDetail} />
        <Fact label="조식" value={lodging.breakfast} />
      </div>

      <dl className="grid gap-x-6 gap-y-2 border-t border-line px-5 py-4 text-xs sm:grid-cols-2">
        <Row label="주소">
          {lodging.addressLocal}
          {lodging.addressEn ? (
            <span className="mt-0.5 block text-slate-500">{lodging.addressEn}</span>
          ) : null}
        </Row>
        <Row label="전화">
          <span className="font-mono">{lodging.phone}</span>
        </Row>
        <Row label="결제">
          <span className="font-medium text-slate-800">{lodging.payment}</span>
        </Row>
        <Row label="현장세">
          <span className="text-amber">{lodging.localTax}</span>
        </Row>
        <Row label="무료취소">
          <span className="text-mint">{lodging.cancellation}</span>
        </Row>
        {lodging.parking ? (
          <Row label="주차">{lodging.parking}</Row>
        ) : null}
      </dl>

      {lodging.notes?.length ? (
        <ul className="space-y-1.5 border-t border-line bg-panel-2/40 px-5 py-3.5">
          {lodging.notes.map((note) => (
            <li key={note} className="flex gap-2 text-[11px] leading-relaxed text-slate-500">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-300" />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </Card>
  );
}

export function RentalCarSection({ car }: { car: RentalCar }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line bg-panel-2/60 px-5 py-4">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-white text-lg">
            🚐
          </span>
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.18em] text-mint">Rental car</p>
            <div className="mt-0.5 flex flex-wrap items-center gap-2">
              <h3 className="text-xl font-bold text-slate-900">{car.carClass}</h3>
              <span className="text-xs text-slate-500">{car.company}</span>
              {car.bookingRef ? (
                <Badge tone="neutral">예약 {car.bookingRef}</Badge>
              ) : null}
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              {[car.seats, car.transmission].filter(Boolean).join(" · ")}
            </p>
          </div>
        </div>
        <Badge tone="sky">공항 인수 · 반납</Badge>
      </div>

      <div className="grid gap-2.5 p-5 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <div className="rounded-xl border border-mint/25 bg-mint/8 px-3.5 py-3">
          <p className="text-[11px] uppercase tracking-wider text-mint">인수</p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900">{car.pickup}</p>
          <p className="mt-0.5 text-[11px] text-slate-500">{car.branch.name}</p>
        </div>
        <div className="hidden justify-center text-slate-300 sm:flex" aria-hidden="true">
          →
        </div>
        <div className="rounded-xl border border-sky/25 bg-sky/8 px-3.5 py-3">
          <p className="text-[11px] uppercase tracking-wider text-sky">반납</p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900">{car.dropoff}</p>
          <p className="mt-0.5 text-[11px] text-slate-500">{car.branch.name}</p>
        </div>
      </div>

      <div className="grid gap-3 border-t border-line px-5 py-4 sm:grid-cols-2">
        <dl className="space-y-2 text-xs">
          <Row label="지점">
            <span className="font-medium text-slate-800">{car.branch.nameLocal ?? car.branch.name}</span>
            <span className="mt-0.5 block text-slate-500">{car.branch.access}</span>
          </Row>
          <Row label="영업">
            <span className="font-mono">{car.branch.hours}</span>
          </Row>
          <Row label="전화">
            <span className="font-mono">{car.branch.phone}</span>
          </Row>
          <Row label="주소">
            <span className="text-slate-500">{car.branch.address}</span>
          </Row>
        </dl>

        <dl className="space-y-2 text-xs">
          <Row label="선결제">
            <span className="font-medium text-slate-800">{car.payment.prepaid}</span>
          </Row>
          <Row label="현장">
            <span className="font-medium text-amber">{car.payment.onsite}</span>
          </Row>
          <Row label="합계">
            <span className="font-mono font-semibold text-slate-900">{car.payment.total}</span>
          </Row>
          {car.payment.deposit ? <Row label="보증금">{car.payment.deposit}</Row> : null}
          <Row label="무료취소">
            <span className="text-mint">{car.cancellation}</span>
          </Row>
        </dl>
      </div>

      <div className="border-t border-line px-5 py-4">
        <p className="text-[11px] uppercase tracking-wider text-slate-500">포함 사항</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {car.extras.map((extra) => (
            <span
              key={extra.label}
              title={extra.detail}
              className="rounded-full border border-line bg-panel-2 px-2.5 py-1 text-[11px] text-slate-600"
            >
              {extra.label}
              {extra.detail ? (
                <span className="ml-1 text-slate-400">· {extra.detail}</span>
              ) : null}
            </span>
          ))}
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
          {car.luggageNote}
        </p>
      </div>

      <div className="border-t border-line px-5 py-4">
        <div className="rounded-xl border border-mint/25 bg-mint/5 px-3.5 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm">🛡️</span>
            <p className="text-sm font-semibold text-slate-900">{car.insurance.name}</p>
            <Badge tone="mint">가입 완료</Badge>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {car.insurance.coverage.map((item) => (
              <span
                key={item}
                className="rounded-full border border-mint/20 bg-white px-2 py-0.5 text-[11px] text-slate-600"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
            {car.insurance.caution}
          </p>
        </div>
      </div>

      <div className="border-t border-line px-5 py-4">
        <p className="text-[11px] uppercase tracking-wider text-slate-500">
          인수 필수 준비물
        </p>
        <ol className="mt-2 grid gap-2 sm:grid-cols-3">
          {car.documents.map((doc, index) => (
            <li
              key={doc.label}
              className="rounded-xl border border-line bg-panel-2 px-3 py-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm">{doc.icon}</span>
                <span className="font-mono text-[10px] text-slate-400">0{index + 1}</span>
              </div>
              <p className="mt-1 text-xs font-medium leading-snug text-slate-800">
                {doc.label}
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{doc.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </Card>
  );
}

export function RentalGuideSection({ guide }: { guide: RentalGuide }) {
  return (
    <Card className="overflow-hidden">
      <div className="border-b border-line bg-panel-2/60 px-5 py-4 sm:px-6">
        <div className="flex items-start gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-white text-xl">
            📋
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mint">
              How to rent
            </p>
            <h3 className="mt-0.5 text-lg font-bold leading-snug text-slate-900">
              {guide.title}
            </h3>
          </div>
        </div>
        <p className="mt-3 rounded-xl border border-line bg-white px-4 py-3 text-sm leading-relaxed text-slate-700">
          {guide.intro}
        </p>
      </div>

      <div className="border-b border-line px-5 py-4 sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          카운터에 들고 갈 것 — 이 3가지
        </p>
        <ul className="mt-2 grid gap-2 sm:grid-cols-3">
          {guide.mustBring.map((item) => (
            <li
              key={item.label}
              className="rounded-xl border-2 border-mint/25 bg-mint/5 px-3.5 py-3"
            >
              <span className="text-lg">{item.icon}</span>
              <p className="mt-1 text-sm font-bold leading-snug text-slate-900">
                {item.label}
              </p>
              {item.detail ? (
                <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{item.detail}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>

      <ol className="space-y-3 p-5 sm:p-6">
        {guide.steps.map((step) => (
          <li
            key={step.no}
            className="rounded-xl border border-line bg-panel-2/50 px-4 py-4 sm:px-5"
          >
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mint text-lg font-bold text-white">
                {step.no}
              </span>
              <div className="min-w-0 flex-1">
                {step.when ? (
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-sky">
                    {step.when}
                  </p>
                ) : null}
                <h4 className="mt-0.5 text-lg font-bold leading-snug text-slate-900">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{step.detail}</p>

                {step.points?.length ? (
                  <ul className="mt-3 space-y-2 border-t border-line pt-3">
                    {step.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-2 text-sm leading-relaxed text-slate-700"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {step.phrase ? (
                  <div className="mt-3 rounded-xl border-2 border-sky/30 bg-white px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      카운터에서 이대로 보여 주세요
                    </p>
                    <p className="mt-1 text-xl font-bold leading-snug text-slate-900" lang="ja">
                      「{step.phrase.jp}」
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-sky">
                      {step.phrase.ko}
                    </p>
                  </div>
                ) : null}

                {step.emphasis ? (
                  <div className="mt-3 flex flex-wrap items-end justify-between gap-2 rounded-xl border border-amber/30 bg-amber/5 px-4 py-3">
                    <p className="text-sm font-semibold text-slate-700">
                      {step.emphasis.label}
                    </p>
                    <p className="font-mono text-2xl font-bold text-slate-900">
                      {step.emphasis.value}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ol>

      {guide.checkin ? (
        <div className="border-t border-line px-5 py-4 sm:px-6">
          <div className="rounded-xl border border-sky/25 bg-sky/5 px-4 py-3.5">
            <p className="text-sm font-bold text-slate-900">{guide.checkin.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {guide.checkin.note}
            </p>
            <ul className="mt-2 space-y-1.5">
              {guide.checkin.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-2 text-sm leading-relaxed text-slate-700"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <a
              href={guide.checkin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-sky/40 hover:text-sky"
            >
              🔗 {guide.checkin.urlLabel}
            </a>
          </div>
        </div>
      ) : null}

      {guide.cautions.length ? (
        <div className="border-t border-line px-5 py-4 sm:px-6">
          <ul className="space-y-2 rounded-xl border border-amber/25 bg-amber/5 px-4 py-3">
            {guide.cautions.map((caution) => (
              <li key={caution} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                <span>{caution}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {guide.source ? (
        <p className="border-t border-line bg-panel-2/40 px-5 py-3 text-[11px] leading-relaxed text-slate-500">
          {guide.source}
        </p>
      ) : null}
    </Card>
  );
}

export function CostSection({ costs }: { costs: CostSummary }) {
  return (
    <Card className="p-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-line bg-panel-2 px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-mint" />
            <p className="text-sm font-semibold text-slate-900">사전 결제 완료</p>
          </div>
          <ul className="mt-3 space-y-2">
            {costs.prepaid.map((line) => (
              <li key={line.label} className="flex items-start justify-between gap-3">
                <span className="min-w-0">
                  <span className="block text-xs text-slate-700">{line.label}</span>
                  {line.note ? (
                    <span className="block text-[11px] text-slate-500">{line.note}</span>
                  ) : null}
                </span>
                <span className="shrink-0 font-mono text-xs font-semibold text-slate-900">
                  {line.amount}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
            <span className="text-[11px] uppercase tracking-wider text-slate-500">소계</span>
            <span className="font-mono text-sm font-semibold text-mint">
              {costs.prepaidTotal}
            </span>
          </div>
          {costs.prepaidPerPerson ? (
            <div className="mt-1 flex items-center justify-between">
              <span className="text-[11px] tracking-wider text-slate-500">1인</span>
              <span className="font-mono text-sm font-semibold text-slate-800">
                {costs.prepaidPerPerson}
              </span>
            </div>
          ) : null}
          {costs.prepaidNote ? (
            <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
              {costs.prepaidNote}
            </p>
          ) : null}
        </div>

        <div className="rounded-xl border border-line bg-panel-2 px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" />
            <p className="text-sm font-semibold text-slate-900">
              현장 결제 예정{costs.onsiteNote ? " · 카드 가능" : ""}
            </p>
          </div>
          {costs.onsiteNote ? (
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
              {costs.onsiteNote}
            </p>
          ) : null}
          <ul className="mt-3 space-y-2">
            {costs.onsite.map((line) => (
              <li key={line.label} className="flex items-start justify-between gap-3">
                <span className="min-w-0">
                  <span className="block text-xs text-slate-700">{line.label}</span>
                  {line.note ? (
                    <span className="block text-[11px] text-slate-500">{line.note}</span>
                  ) : null}
                </span>
                <span className="shrink-0 font-mono text-xs font-semibold text-slate-900">
                  {line.amount}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
            <span className="text-[11px] uppercase tracking-wider text-slate-500">소계</span>
            <span className="font-mono text-sm font-semibold text-amber">
              {costs.onsiteTotal}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3 rounded-xl border border-line bg-white px-4 py-4">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-slate-500">
            총 예상 비용 (4인)
          </p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900">
            {costs.grandTotal}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] uppercase tracking-wider text-slate-500">1인당</p>
          <p className="mt-1 font-mono text-lg font-semibold text-mint">{costs.perPerson}</p>
          {costs.prepaidPerPerson ? (
            <p className="mt-0.5 text-[11px] text-slate-500">
              사전 결제분 1인 {costs.prepaidPerPerson} 포함
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-3">
        <p className="text-[11px] uppercase tracking-wider text-slate-500">별도 비용</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {costs.excluded.map((item) => (
            <span
              key={item}
              className="rounded-full border border-line bg-panel-2 px-2.5 py-1 text-[11px] text-slate-600"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-3 text-[11px] leading-relaxed text-slate-500">{costs.source}</p>
    </Card>
  );
}
