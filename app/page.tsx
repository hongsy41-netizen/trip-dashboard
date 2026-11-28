import Link from "next/link";
import { Badge, Card, SectionTitle, Stat } from "@/components/ui";
import { WeatherIcon } from "@/components/weather-icon";
import { Countdown } from "@/components/countdown";
import { ChecklistProgress } from "@/components/checklist";
import {
  formatRange,
  getUpcomingTrip,
  nightsBetween,
  trips,
  type Trip,
} from "@/lib/trips";

function TripRow({ trip }: { trip: Trip }) {
  const isUpcoming = trip.status === "upcoming" || trip.status === "active";

  return (
    <Link
      href={`/trips/${trip.slug}`}
      className="group flex flex-col gap-3 rounded-xl border border-line bg-white p-4 transition-colors hover:border-mint/40 hover:bg-panel-2 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-semibold text-slate-900">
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
        <p className="mt-1 truncate text-sm text-slate-600">{trip.purpose}</p>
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
  const foods = upcoming?.places.filter((p) => p.role === "food") ?? [];
  const mapLink =
    upcoming?.links.find((link) => link.label.includes("풀만")) ??
    upcoming?.links.find((link) => link.label.includes("지도"));
  const tripDay = upcoming?.weather.days.find(
    (day) => day.date === upcoming.startDate,
  );
  const nights = upcoming ? nightsBetween(upcoming.startDate, upcoming.endDate) : 0;

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-10 pt-8 sm:px-8 sm:pt-12">
      {upcoming ? (
        <>
          <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
            <Card className="animate-fade-up relative overflow-hidden p-7 sm:p-8">
              <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-mint/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-sky/10 blur-3xl" />

              <div className="relative">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="mint">NEXT TRIP</Badge>
                  <Badge tone="sky">
                    <Countdown targetIso={upcoming.startDate} />
                  </Badge>
                  <span className="text-xs text-slate-500">
                    {upcoming.country} · {nights}박 {nights + 1}일
                  </span>
                </div>

                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                  {upcoming.destinationKo}
                  <span className="ml-3 align-middle text-xl font-normal text-slate-500">
                    {upcoming.destinationLocal}
                  </span>
                </h1>

                <p className="mt-2 font-mono text-sm text-slate-500">
                  {formatRange(upcoming.startDate, upcoming.endDate)}
                </p>

                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-slate-500">
                  {upcoming.flights.map((flight) => (
                    <span
                      key={flight.direction}
                      className="inline-flex items-center gap-1.5"
                    >
                      <span className="text-slate-400">✈</span>
                      {flight.flightNo}
                      <span className="text-slate-400">
                        {flight.fromCode} {flight.fromTime}
                      </span>
                      →
                      <span className="text-slate-400">
                        {flight.toCode} {flight.toTime}
                      </span>
                    </span>
                  ))}
                </div>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600">
                  {upcoming.summary}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <Link
                    href={`/trips/${upcoming.slug}`}
                    className="rounded-lg bg-mint px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-mint/90"
                  >
                    출장 페이지 열기
                  </Link>
                  {mapLink ? (
                    <a
                      href={mapLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-line bg-white px-4 py-2 text-sm text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
                    >
                      {mapLink.label}
                    </a>
                  ) : null}
                </div>

                <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <Stat label="숙소" value="풀만 우시" hint="체크인 14:00" />
                  <Stat label="방문처" value="고객사 R&D" hint="차 5~10분" />
                  <Stat
                    label="출장지 기온"
                    value={tripDay ? `${tripDay.low}° / ${tripDay.high}°` : "-"}
                    hint="최저 / 최고"
                  />
                  <Stat
                    label="강수"
                    value={tripDay ? `${tripDay.precip}%` : "-"}
                    hint={tripDay?.condition ?? ""}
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
                        ? "bg-mint/8 ring-1 ring-inset ring-mint/20"
                        : "hover:bg-slate-900/4"
                    }`}
                  >
                    <WeatherIcon
                      kind={day.icon}
                      className={`h-6 w-6 shrink-0 ${
                        day.icon === "sun" ? "text-amber" : "text-sky"
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-800">
                        {day.label}
                      </p>
                      <p className="truncate text-[11px] text-slate-500">
                        {day.condition}
                        {day.note ? ` · ${day.note}` : ""}
                      </p>
                    </div>
                    <div className="shrink-0 text-right font-mono text-sm">
                      <span className="text-slate-900">{day.high}°</span>
                      <span className="text-slate-400"> / </span>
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

          {upcoming.running ? (
            <Card className="mt-5 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-panel-2 text-base">
                  🏃
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    새벽 10km 러닝 코스 {upcoming.running.courses.length}곳
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    호텔 앞 2.5km 순환부터 타이후 레인보우 트랙까지 — 동선·고저도
                    지도
                  </p>
                </div>
              </div>
              <Link
                href={`/trips/${upcoming.slug}/#running`}
                className="shrink-0 rounded-lg border border-line bg-white px-3.5 py-2 text-sm text-slate-700 transition-colors hover:border-mint/40 hover:text-mint"
              >
                러닝 지도 보기 →
              </Link>
            </Card>
          ) : null}

          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <Card className="p-6">
              <SectionTitle eyebrow="Alerts" title="오늘의 브리핑" />
              <ul className="mt-4 space-y-2.5">
                {upcoming.weather.alerts.slice(0, 4).map((alert) => (
                  <li key={alert} className="flex gap-2.5 text-sm text-slate-600">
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
              <SectionTitle
                eyebrow="Food"
                title="호텔 근처 맛집"
                right={
                  <Link
                    href={`/trips/${upcoming.slug}`}
                    className="text-xs text-slate-500 transition-colors hover:text-mint"
                  >
                    더 보기 →
                  </Link>
                }
              />
              <ul className="mt-4 space-y-2">
                {foods.slice(0, 4).map((food) => (
                  <li key={food.name} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
                    <span className="min-w-0">
                      <span className="block text-sm text-slate-800">
                        {food.name}
                        {food.nameLocal ? (
                          <span className="ml-1.5 text-[11px] text-slate-500">
                            {food.nameLocal}
                          </span>
                        ) : null}
                      </span>
                      <span className="block text-[11px] text-slate-500">
                        {food.distance}
                        {food.note ? ` · ${food.note}` : ""}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="mt-5">
            <Card className="p-6">
              <SectionTitle eyebrow="Quick links" title="바로가기" />
              <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {upcoming.links.map((link) => (
                  <a
                    key={`${link.label}-${link.href}`}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-lg border border-line px-3.5 py-2.5 transition-colors hover:border-mint/40 hover:bg-mint/5"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm text-slate-800 group-hover:text-mint">
                        {link.label}
                      </span>
                      {link.note ? (
                        <span className="block truncate text-[11px] text-slate-500">
                          {link.note}
                        </span>
                      ) : null}
                    </span>
                    <span className="shrink-0 text-slate-400 transition-colors group-hover:text-mint">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </Card>
          </div>
        </>
      ) : (
        <Card className="p-8">
          <p className="text-sm text-slate-600">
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
