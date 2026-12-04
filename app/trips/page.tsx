import Link from "next/link";
import type { Metadata } from "next";
import { Badge, Card } from "@/components/ui";
import { Countdown } from "@/components/countdown";
import { formatRange, tripKindLabel, tripPhase, trips } from "@/lib/trips";

export const metadata: Metadata = {
  title: "여행·출장 목록 · Trip Dashboard",
};

export default function TripsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-10 pt-8 sm:px-8 sm:pt-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mint">
            Trips
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            여행·출장 목록
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            총 {trips.length}건 · 최신순
          </p>
        </div>
        <Link
          href="/"
          className="rounded-lg border border-line bg-white px-3 py-1.5 text-sm text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
        >
          ← 대시보드
        </Link>
      </div>

      <div className="mt-6 grid gap-3">
        {trips
          .slice()
          .sort((a, b) => b.startDate.localeCompare(a.startDate))
          .map((trip) => (
          <Link key={trip.slug} href={`/trips/${trip.slug}`} className="group">
            <Card className="p-5 transition-colors group-hover:border-mint/40">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-slate-900">
                      {trip.destinationKo}
                      <span className="ml-2 text-sm font-normal text-slate-500">
                        {trip.destinationLocal}
                      </span>
                    </h2>
                    <Badge tone="neutral">{tripKindLabel(trip)}</Badge>
                    {tripPhase(trip) === "completed" ? (
                      <Badge tone="neutral">완료</Badge>
                    ) : (
                      <Badge tone="mint">
                        <Countdown targetIso={trip.startDate} />
                      </Badge>
                    )}
                    <Badge tone="neutral">{trip.country}</Badge>
                  </div>

                  <p className="mt-2 text-sm text-slate-700">{trip.purpose}</p>
                  <p className="mt-1.5 font-mono text-xs text-slate-500">
                    {formatRange(trip.startDate, trip.endDate)}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-500">
                    <span>{trip.weather.headline}</span>
                    <span>
                      체크리스트 {trip.checklist.length}개 · 일정{" "}
                      {trip.timeline.reduce(
                        (sum, day) => sum + day.items.length,
                        0,
                      )}
                      개
                    </span>
                  </div>
                </div>

                <span className="shrink-0 self-end text-sm text-slate-500 transition-colors group-hover:text-mint sm:self-center">
                  상세 보기 →
                </span>
              </div>
            </Card>
          </Link>
          ))}
      </div>

      <p className="mt-6 text-xs text-slate-500">
        새 여행·출장을 추가하려면 <code className="text-slate-600">lib/trips.ts</code>의{" "}
        <code className="text-slate-600">trips</code> 배열에 항목을 추가하면 목록과
        상세 페이지가 자동으로 생성됩니다.
      </p>
    </main>
  );
}
