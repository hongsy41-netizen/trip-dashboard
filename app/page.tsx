import Link from "next/link";
import { Badge, Card, SectionTitle, Stat } from "@/components/ui";
import { WeatherIcon } from "@/components/weather-icon";
import { Countdown } from "@/components/countdown";
import { ChecklistProgress } from "@/components/checklist";
import { formatRange, getUpcomingTrip, trips, type Trip } from "@/lib/trips";

function TripRow({ trip }: { trip: Trip }) {
  const isUpcoming = trip.status === "upcoming" || trip.status === "active";

  return (
    <Link
      href={`/trips/${trip.slug}`}
      className="group flex flex-col gap-3 rounded-xl border border-line bg-panel-2/50 p-4 transition-colors hover:border-mint/40 hover:bg-panel-2 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-white">
            {trip.destinationKo}
            <span className="ml-1.5 text-sm font-normal text-slate-500">
              {trip.destinationLocal}
            </span>
          </h3>
          {isUpcoming ? (
            <Badge tone="mint">
              <Countdown targetIso={trip.startDate} />
            </Badge>
          ) : (
            <Badge tone="neutral">완료</Badge>
          )}
        </div>
        <p className="mt-1 truncate text-sm text-slate-400">{trip.purpose}</p>
        <p className="mt-1 font-mono text-xs text-slate-500">
          {formatRange(trip.startDate, trip.endDate)}
        </p>
      </div>
      <span className="shrink-0 text-sm text-slate-500 transition-colors group-hover:text-mint">
        열기 →
      </span>
    </Link>
  );
}

export default function Home() {
  const upcoming = getUpcomingTrip();
  const forecast = upcoming?.weather.days.slice(0, 4) ?? [];
  const partner = upcoming?.places.find((p) => p.role === "partner");
  const hotel = upcoming?.places.find((p) => p.role === "hotel");
  const tripDay = upcoming?.weather.days.find(
    (day) => day.date === upcoming.startDate,
  );

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-10 pt-8 sm:px-8 sm:pt-12">
      {upcoming ? (
        <>
          <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
            <Card className="animate-fade-up relative overflow-hidden p-7 sm:p-8">
              <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-mint/12 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-sky/10 blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-2">
                  <Badge tone="mint">NEXT TRIP</Badge>
                  <Badge tone="sky">
                    <Countdown targetIso={upcoming.startDate} />
                  </Badge>
                  <span className="text-xs text-slate-500">
                    {upcoming.country}
                  </span>
                </div>

                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  {upcoming.destinationKo}
                  <span className="ml-3 align-middle text-xl font-normal text-slate-500">
                    {upcoming.destinationLocal}
                  </span>
                </h1>

                <p className="mt-2 font-mono text-sm text-slate-400">
                  {formatRange(upcoming.startDate, upcoming.endDate)}
                </p>

                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-slate-500">
                  {upcoming.flights.map((flight) => (
                    <span
                      key={flight.direction}
                      className="inline-flex items-center gap-1.5"
                    >
                      <span className="text-slate-600">✈</span>
                      {flight.flightNo}
                      <span className="text-slate-600">
                        {flight.fromCode} {flight.fromTime}
                      </span>
                      →
                      <span className="text-slate-600">
                        {flight.toCode} {flight.toTime}
                      </span>
                    </span>
                  ))}
                </div>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300">
                  {upcoming.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <Link
                    href={`/trips/${upcoming.slug}`}
                    className="rounded-lg bg-mint px-4 py-2 text-sm font-semibold text-canvas transition-transform hover:scale-[1.02] active:scale-100"
                  >
                    출장 페이지 열기
                  </Link>
                  <a
                    href={upcoming.links[3]?.href ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-line px-4 py-2 text-sm text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                  >
                    방문 지역 지도
                  </a>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <Stat label="숙소" value="신우구 숙소" hint="체크인 14:00" />
                  <Stat label="방문처" value="고객사 R&D" hint="차 5~10분" />
                  <Stat
                    label="출장지 기온"
                    value={tripDay ? `${tripDay.low}° / ${tripDay.high}°` : "-"}
                    hint="최저 / 최고"
                  />
                  <Stat
                    label="강수"
                    value={tripDay ? `${tripDay.precip}%` : "-"}
                    hint="맑음"
                  />
                </div>
              </div>
            </Card>

            <Card className="animate-fade-up p-6">
              <SectionTitle
                eyebrow="Forecast"
                title="현지 날씨"
                right={
                  <span className="font-mono text-[11px] text-slate-500">
                    {upcoming.weather.headline}
                  </span>
                }
              />
              <ul className="mt-4 space-y-1.5">
                {forecast.map((day) => (
                  <li
                    key={day.date}
                    className={`flex items-center gap-3 rounded-lg px-2.5 py-2 ${
                      day.date === upcoming.startDate
                        ? "bg-mint/8 ring-1 ring-inset ring-mint/25"
                        : "hover:bg-white/3"
                    }`}
                  >
                    <WeatherIcon
                      kind={day.icon}
                      className={`h-6 w-6 shrink-0 ${
                        day.icon === "sun" ? "text-amber" : "text-sky"
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-200">
                        {day.label}
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        {day.condition}
                        {day.note ? ` · ${day.note}` : ""}
                      </p>
                    </div>
                    <div className="shrink-0 text-right font-mono text-sm">
                      <span className="text-white">{day.high}°</span>
                      <span className="text-slate-500"> / </span>
                      <span className="text-sky">{day.low}°</span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
                {upcoming.weather.source}
              </p>
            </Card>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <Card className="p-6">
              <SectionTitle eyebrow="Alerts" title="오늘의 브리핑" />
              <ul className="mt-4 space-y-2.5">
                {upcoming.weather.alerts.slice(0, 4).map((alert) => (
                  <li key={alert} className="flex gap-2.5 text-sm text-slate-300">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                    <span className="leading-relaxed">{alert}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-6">
              <SectionTitle
                eyebrow="Checklist"
                title="준비물"
                right={
                  <Link
                    href={`/trips/${upcoming.slug}`}
                    className="text-xs text-slate-500 transition-colors hover:text-mint"
                  >
                    전체 보기 →
                  </Link>
                }
              />
              <ChecklistProgress
                slug={upcoming.slug}
                items={upcoming.checklist}
                className="mt-5"
              />
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <Stat label="숙소→방문처" value={partner?.distance ?? "-"} />
                <Stat label="공항→숙소" value={hotel?.distance ?? "-"} />
              </div>
            </Card>

            <Card className="p-6">
              <SectionTitle eyebrow="Quick links" title="바로가기" />
              <ul className="mt-4 space-y-1">
                {upcoming.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-white/4"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm text-slate-200 group-hover:text-white">
                          {link.label}
                        </span>
                        {link.note ? (
                          <span className="block truncate text-[11px] text-slate-500">
                            {link.note}
                          </span>
                        ) : null}
                      </span>
                      <span className="shrink-0 text-slate-600 transition-colors group-hover:text-mint">
                        ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </>
      ) : (
        <Card className="p-8">
          <p className="text-sm text-slate-400">
            예정된 출장이 없습니다. <code>lib/trips.ts</code>에 추가하세요.
          </p>
        </Card>
      )}

      <div className="mt-10">
        <SectionTitle
          eyebrow="Trips"
          title="출장 목록"
          right={
            <Link
              href="/trips"
              className="text-xs text-slate-500 transition-colors hover:text-mint"
            >
              전체 보기 →
            </Link>
          }
        />
        <div className="mt-4 space-y-2.5">
          {trips.map((trip) => (
            <TripRow key={trip.slug} trip={trip} />
          ))}
        </div>
      </div>
    </main>
  );
}
