import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Badge, Card, SectionTitle, Stat } from "@/components/ui";
import { WeatherIcon } from "@/components/weather-icon";
import { Countdown } from "@/components/countdown";
import { Checklist } from "@/components/checklist";
import { RunningSection } from "@/components/running-section";
import { FoodSection } from "@/components/food-section";
import { GolfSection, GolfGuideSection, GolfMorningTips, GolfPhraseSection } from "@/components/golf-section";
import { WalkingFoodSection } from "@/components/walking-food-section";
import { AtmSection } from "@/components/atm-section";
import { TripOverviewMap } from "@/components/trip-overview-map";
import {
  LodgingSection,
  RentalCarSection,
  RentalGuideSection,
  CostSection,
} from "@/components/booking-sections";
import {
  formatKoreanDate,
  formatRange,
  getTrip,
  nightsBetween,
  tripKindLabel,
  trips,
  type Place,
  type PlaceRole,
  type TimelineKind,
} from "@/lib/trips";

export function generateStaticParams() {
  return trips.map((trip) => ({ slug: trip.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const trip = getTrip(slug);
  if (!trip) return { title: "트립 정보 없음" };
  return {
    title: `${trip.destinationKo} ${tripKindLabel(trip)} · Trip Dashboard`,
    description: trip.summary,
  };
}

const PLACE_META: Record<PlaceRole, { icon: string; label: string }> = {
  hotel: { icon: "🏨", label: "숙소" },
  partner: { icon: "🏢", label: "방문처" },
  airport: { icon: "✈️", label: "공항" },
  station: { icon: "🚄", label: "철도" },
  rental: { icon: "🚐", label: "렌터카" },
  sight: { icon: "📍", label: "명소" },
  food: { icon: "🍽️", label: "맛집" },
};

const KIND_META: Record<TimelineKind, { dot: string; label: string }> = {
  travel: { dot: "bg-sky", label: "이동" },
  drive: { dot: "bg-sky", label: "운전" },
  checkin: { dot: "bg-mint", label: "체크인" },
  tour: { dot: "bg-amber", label: "일정" },
  meeting: { dot: "bg-mint", label: "미팅" },
  meal: { dot: "bg-amber", label: "식사" },
  rest: { dot: "bg-slate-300", label: "휴식" },
  buffer: { dot: "bg-slate-300", label: "여유" },
};

function PlaceCard({ place }: { place: Place }) {
  const meta = PLACE_META[place.role];

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-panel-2 text-base">
            {meta.icon}
          </span>
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-wider text-slate-500">
              {meta.label}
            </p>
            <h3 className="truncate text-sm font-semibold text-slate-900">
              {place.name}
            </h3>
          </div>
        </div>
        {place.mapQuery ? (
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              place.mapQuery,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-md border border-line bg-white px-2 py-1 text-[11px] text-slate-500 transition-colors hover:border-mint/40 hover:text-mint"
          >
            지도 ↗
          </a>
        ) : null}
      </div>

      {place.nameLocal ? (
        <p className="mt-2.5 text-xs text-slate-600">{place.nameLocal}</p>
      ) : null}

      <dl className="mt-2.5 space-y-1 text-xs">
        {place.address || place.addressLocal ? (
          <div className="flex gap-2">
            <dt className="w-10 shrink-0 text-slate-400">주소</dt>
            <dd className="text-slate-600">
              {place.addressLocal ?? place.address}
              {place.addressLocal && place.address ? (
                <span className="mt-0.5 block text-slate-500">
                  {place.address}
                </span>
              ) : null}
            </dd>
          </div>
        ) : null}
        {place.phone ? (
          <div className="flex gap-2">
            <dt className="w-10 shrink-0 text-slate-400">전화</dt>
            <dd className="font-mono text-slate-600">{place.phone}</dd>
          </div>
        ) : null}
        {place.distance ? (
          <div className="flex gap-2">
            <dt className="w-10 shrink-0 text-slate-400">거리</dt>
            <dd className="text-mint">{place.distance}</dd>
          </div>
        ) : null}
      </dl>

      {place.note ? (
        <p className="mt-3 border-t border-line pt-3 text-[11px] leading-relaxed text-slate-500">
          {place.note}
        </p>
      ) : null}
    </Card>
  );
}

export default async function TripDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const trip = getTrip(slug);

  if (!trip) notFound();

  const partner = trip.places.find((p) => p.role === "partner");
  const hotel = trip.places.find((p) => p.role === "hotel");
  const kindLabel = tripKindLabel(trip);
  const stops = trip.places.filter((p) => p.role !== "food");
  const foods = trip.places.filter((p) => p.role === "food");
  const tripDay = trip.weather.days.find((day) => day.date === trip.startDate);
  const nights = nightsBetween(trip.startDate, trip.endDate);
  const totalSchedule = trip.timeline.reduce(
    (sum, day) => sum + day.items.length,
    0,
  );

  return (
    <main className="trip-readable mx-auto w-full max-w-6xl px-5 pb-10 pt-8 sm:px-8 sm:pt-12">
      <Link
        href="/trips"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 transition-colors hover:text-slate-900"
      >
        ← {kindLabel} 목록
      </Link>

      {/* Hero */}
      <Card className="animate-fade-up relative mt-4 overflow-hidden p-7 sm:p-9">
        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-mint/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-sky/10 blur-3xl" />

        <div className="relative">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="mint">
              <Countdown targetIso={trip.startDate} />
            </Badge>
            <Badge tone="sky">{trip.country}</Badge>
            <Badge tone="neutral">{kindLabel}</Badge>
            <span className="text-xs text-slate-500">
              {nights}박 {nights + 1}일
            </span>
          </div>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {trip.destinationKo}
            <span className="ml-3 align-middle text-xl font-normal text-slate-500">
              {trip.destinationLocal}
            </span>
          </h1>

          <p className="mt-2 font-mono text-sm text-slate-500">
            {formatRange(trip.startDate, trip.endDate)}
          </p>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
            {trip.summary}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <Stat
              label="숙소"
              value={trip.lodging?.shortName ?? trip.lodging?.name ?? hotel?.name ?? "-"}
              hint={
                trip.lodging
                  ? `${trip.lodging.nights}박 · ${trip.lodging.rooms}`
                  : hotel?.distance
              }
            />
            <Stat
              label={trip.car ? "렌터카" : "방문처"}
              value={
                trip.car ? trip.car.shortName ?? trip.car.carClass : partner?.name ?? "-"
              }
              hint={trip.car ? `인수 ${trip.car.pickup}` : partner?.distance}
            />
            <Stat
              label={trip.weather.title ? "현지 기온 (평년)" : "출장일 기온"}
              value={tripDay ? `${tripDay.low}° / ${tripDay.high}°` : "-"}
              hint="최저 / 최고"
            />
            <Stat
              label="일정"
              value={`${totalSchedule}개`}
              hint={`${trip.timeline.length}일 구성`}
            />
          </div>

          {trip.golf ? (
            <div className="mt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mint">
                골프 티오프 한눈에
              </p>
              <div className="mt-1.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                {trip.golf.rounds.map((round) => (
                  <div
                    key={`${round.date}-${round.teeTime}`}
                    className="rounded-xl border border-line bg-white px-3 py-2.5"
                  >
                    <p className="text-[11px] font-semibold text-slate-500">
                      {formatKoreanDate(round.date)}
                    </p>
                    <p className="mt-0.5 font-mono text-xl font-bold text-slate-900">
                      {round.teeTime}
                    </p>
                    <p className="text-sm font-semibold leading-snug text-slate-700">
                      {round.course}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {round.status === "pending"
                        ? "오픈 대기"
                        : `${round.start} · 4인`}
                    </p>
                  </div>
                ))}
                <div className="rounded-xl border border-line bg-white px-3 py-2.5">
                  <p className="text-[11px] font-semibold text-slate-500">3월 26일 (금)</p>
                  <p className="mt-0.5 font-mono text-xl font-bold text-slate-900">15:30</p>
                  <p className="text-sm font-semibold leading-snug text-slate-700">
                    렌터카 반납
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">18:30 귀국편</p>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </Card>

      {/* 전체 위치 지도 */}
      {trip.locations ? (
        <div className="mt-5" id="map">
          <SectionTitle
            eyebrow="Map"
            title={trip.locations.title}
            className="px-1"
            right={
              <span className="text-[11px] text-slate-500">
                공항 · 숙소 · 골프장 5곳
              </span>
            }
          />
          <div className="mt-3">
            <TripOverviewMap data={trip.locations} />
          </div>
        </div>
      ) : null}

      {/* Flights */}
      <div className="mt-5">
        <SectionTitle eyebrow="Flights" title="항공편" className="px-1" />
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {trip.flights.map((flight) => (
            <Card key={flight.direction} className="p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Badge tone={flight.direction === "outbound" ? "mint" : "sky"}>
                    {flight.direction === "outbound" ? "가는 편" : "오는 편"}
                  </Badge>
                  <span className="font-mono text-xs text-slate-600">
                    {flight.airlineCode} {flight.flightNo}
                  </span>
                </div>
                <span className="text-[11px] text-slate-500">
                  {formatKoreanDate(flight.date)}
                </span>
              </div>

              <div className="mt-4 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-mono text-2xl font-semibold text-slate-900">
                    {flight.fromTime}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-slate-700">
                    {flight.fromCode}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {flight.fromName}
                  </p>
                </div>

                <div className="flex min-w-0 flex-1 flex-col items-center pb-5">
                  <span className="whitespace-nowrap text-[10px] text-slate-500">
                    {flight.duration}
                  </span>
                  <span className="mt-1.5 flex w-full items-center gap-1">
                    <span className="h-px flex-1 bg-line" />
                    <span className="text-[10px] text-slate-400">
                      {flight.direct ? "직항" : "경유"}
                    </span>
                    <span className="h-px flex-1 bg-line" />
                  </span>
                </div>

                <div className="min-w-0 text-right">
                  <p className="font-mono text-2xl font-semibold text-slate-900">
                    {flight.toTime}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-slate-700">
                    {flight.toCode}
                  </p>
                  <p className="truncate text-[11px] text-slate-500">
                    {flight.toName}
                  </p>
                </div>
              </div>

              {flight.note ? (
                <p className="mt-4 border-t border-line pt-3 text-[11px] leading-relaxed text-slate-500">
                  {flight.note}
                </p>
              ) : null}
            </Card>
          ))}
        </div>
      </div>

      {/* Lodging */}
      {trip.lodging ? (
        <div className="mt-5" id="stay">
          <LodgingSection lodging={trip.lodging} />
        </div>
      ) : null}

      {/* Rental car */}
      {trip.car ? (
        <div className="mt-5" id="car">
          <RentalCarSection car={trip.car} />
        </div>
      ) : null}

      {trip.car?.guide ? (
        <div className="mt-5" id="car-guide">
          <RentalGuideSection guide={trip.car.guide} />
        </div>
      ) : null}

      {/* Golf */}
      {trip.golf ? (
        <div className="mt-5" id="golf">
          <GolfSection plan={trip.golf} courseMaps={trip.locations?.golfCourses} />
        </div>
      ) : null}

      {trip.golf?.guide ? (
        <div className="mt-5" id="golf-guide">
          <GolfGuideSection guide={trip.golf.guide} />
        </div>
      ) : null}

      {trip.golf?.phrases ? (
        <div className="mt-5" id="golf-phrases">
          <GolfPhraseSection phrases={trip.golf.phrases} />
        </div>
      ) : null}

      {trip.golf?.morningTips ? (
        <div className="mt-5">
          <GolfMorningTips tips={trip.golf.morningTips} />
        </div>
      ) : null}

      {trip.walkingFood ? (
        <div className="mt-5" id="food">
          <WalkingFoodSection guide={trip.walkingFood} />
        </div>
      ) : null}

      {/* Cash · ATM */}
      {trip.atm ? (
        <div className="mt-5" id="cash">
          <SectionTitle
            eyebrow="Cash"
            title="엔화 현금 · 무료 인출"
            className="px-1"
            right={
              <span className="text-[11px] text-slate-500">
                세븐일레븐 ATM 3곳 · 토스 체크카드
              </span>
            }
          />
          <div className="mt-3">
            <AtmSection guide={trip.atm} />
          </div>
        </div>
      ) : null}

      {/* Costs */}
      {trip.costs ? (
        <div className="mt-5" id="cost">
          <SectionTitle eyebrow="Budget" title="비용 정산" className="px-1" />
          <div className="mt-3">
            <CostSection costs={trip.costs} />
          </div>
        </div>
      ) : null}

      {/* Weather */}
      <div className="mt-5">
        <Card className="p-6">
          <SectionTitle
            eyebrow="Weather"
            title={trip.weather.title ?? "현지 날씨"}
            right={
              <span className="font-mono text-[11px] text-slate-500">
                {trip.weather.headline}
              </span>
            }
          />

          <div
            className={`mt-4 grid gap-2.5 sm:grid-cols-2 ${
              trip.weather.days.length > 4 ? "lg:grid-cols-5" : "lg:grid-cols-4"
            }`}
          >
            {trip.weather.days.map((day) => {
              const isKey = day.date === trip.startDate;
              return (
                <div
                  key={day.date}
                  className={`rounded-xl border p-3.5 ${
                    isKey
                      ? "border-mint/30 bg-mint/8"
                      : "border-line bg-panel-2"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-slate-700">
                      {day.label}
                    </p>
                    <WeatherIcon
                      kind={day.icon}
                      className={`h-5 w-5 ${
                        day.icon === "sun" ? "text-amber" : "text-sky"
                      }`}
                    />
                  </div>
                  <p className="mt-2 font-mono text-lg">
                    <span className="text-slate-900">{day.high}°</span>
                    <span className="text-slate-400"> / </span>
                    <span className="text-sky">{day.low}°</span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-600">
                    {day.condition}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {day.precipLabel ?? `강수 ${day.precip}%`} · {day.wind}
                  </p>
                  {day.note ? (
                    <p className="mt-1.5 text-[11px] leading-snug text-amber">
                      {day.note}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>

          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {trip.weather.alerts.map((alert) => (
              <li
                key={alert}
                className="flex gap-2.5 rounded-lg bg-panel-2 px-3 py-2 text-sm text-slate-600"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                <span className="leading-relaxed">{alert}</span>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-[11px] leading-relaxed text-slate-500">
            {trip.weather.source}
          </p>
        </Card>
      </div>

      {/* Places */}
      <div className="mt-5">
        <SectionTitle eyebrow="Places" title="위치 · 이동" className="px-1" />
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {stops.map((place) => (
            <PlaceCard key={place.name} place={place} />
          ))}
        </div>
      </div>

      {/* Food */}
      {trip.food ? (
        <div className="mt-5" id="food">
          <SectionTitle
            eyebrow="Food"
            title={`호텔 근처 맛집 ${trip.food.spots.length}곳`}
            className="px-1"
            right={
              <span className="text-[11px] text-slate-500">
                풀만 우시 뉴 레이크 기준 · 지도 · 메뉴 · 1인 가격
              </span>
            }
          />
          <div className="mt-3">
            <FoodSection guide={trip.food} />
          </div>
        </div>
      ) : foods.length ? (
        <div className="mt-5">
          <SectionTitle eyebrow="Food" title="호텔 근처 맛집" className="px-1" />
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {foods.map((place) => (
              <PlaceCard key={place.name} place={place} />
            ))}
          </div>
        </div>
      ) : null}

      {/* Running */}
      {trip.running ? (
        <div className="mt-5" id="running">
          <SectionTitle
            eyebrow="Running"
            title={`새벽 10km 러닝 코스 ${trip.running.courses.length}곳`}
            className="px-1"
            right={
              <span className="text-[11px] text-slate-500">
                {trip.running.sunrise}
              </span>
            }
          />
          <div className="mt-3">
            <RunningSection plan={trip.running} />
          </div>
        </div>
      ) : null}

      {/* Timeline */}
      <div className="mt-5">
        <Card className="p-6">
          <SectionTitle
            eyebrow="Schedule"
            title="일정"
            right={
              <span className="text-[11px] text-amber">
                {trip.timeline.some((d) => d.draft) ? "임시안 · 수정 가능" : ""}
              </span>
            }
          />

          <div className="mt-5 space-y-7">
            {trip.timeline.map((day) => (
              <div key={day.date}>
                <div className="flex items-center gap-2.5">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {day.label}
                  </h3>
                  <span className="font-mono text-[11px] text-slate-500">
                    {formatKoreanDate(day.date)}
                  </span>
                  {day.draft ? <Badge tone="amber">DRAFT</Badge> : null}
                </div>

                {day.notice ? (
                  <div className="mt-3 rounded-xl border border-amber/30 bg-amber/5 px-4 py-3.5">
                    <p className="text-base font-bold text-slate-900">
                      {day.notice.title}
                    </p>
                    <ol className="mt-2.5 space-y-2">
                      {day.notice.items.map((item, index) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                        >
                          <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white font-mono text-[11px] font-bold text-amber">
                            {index + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}

                <ol className="mt-3 space-y-0">
                  {day.items.map((item, index) => {
                    const kind = KIND_META[item.kind];
                    const isLast = index === day.items.length - 1;
                    return (
                      <li key={`${item.time}-${item.title}`} className="flex gap-3">
                        <div className="flex w-12 shrink-0 flex-col items-end pt-0.5">
                          <span className="font-mono text-xs text-slate-500">
                            {item.time}
                          </span>
                        </div>
                        <div className="relative flex w-4 shrink-0 justify-center">
                          <span
                            className={`mt-1.5 h-2 w-2 rounded-full ${kind.dot}`}
                          />
                          {!isLast ? (
                            <span className="absolute top-4 h-full w-px bg-line" />
                          ) : null}
                        </div>
                        <div className={`min-w-0 ${isLast ? "pb-0" : "pb-4"}`}>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-medium text-slate-800">
                              {item.title}
                            </p>
                            <span className="text-[10px] uppercase tracking-wider text-slate-400">
                              {kind.label}
                            </span>
                          </div>
                          {item.place ? (
                            <p className="mt-0.5 text-[11px] text-mint">
                              {item.place}
                            </p>
                          ) : null}
                          {item.detail ? (
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                              {item.detail}
                            </p>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Checklist */}
      <div className="mt-5">
        <Card className="p-6">
          <SectionTitle eyebrow="Checklist" title="준비물" />
          <div className="mt-4">
            <Checklist slug={trip.slug} items={trip.checklist} />
          </div>
          <p className="mt-4 text-[11px] text-slate-500">
            체크 상태는 이 브라우저에만 저장됩니다(localStorage).
          </p>
        </Card>
      </div>

      {/* Notes */}
      <div className="mt-5">
        <SectionTitle eyebrow="Notes" title="현지 메모" className="px-1" />
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {trip.notes.map((group) => (
            <Card key={group.title} className="p-5">
              <div className="flex items-center gap-2">
                <span className="text-base">{group.icon}</span>
                <h3 className="text-sm font-semibold text-slate-900">
                  {group.title}
                </h3>
              </div>
              <ul className="mt-3 space-y-1.5">
                {group.items.map((note) => (
                  <li
                    key={note}
                    className="flex gap-2 text-xs leading-relaxed text-slate-600"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-300" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>

      {/* Links */}
      <div className="mt-5">
        <Card className="p-6">
          <SectionTitle eyebrow="Links" title="참고 링크" />
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {trip.links.map((link) => (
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

      <p className="mt-6 text-center text-[11px] text-slate-400">
        이 페이지는 <code className="text-slate-500">lib/trips.ts</code>의 데이터로
        생성됩니다. 일정·체크리스트를 수정하면 자동 반영됩니다.
      </p>
    </main>
  );
}
