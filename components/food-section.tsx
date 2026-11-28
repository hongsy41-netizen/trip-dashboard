"use client";

import { useState } from "react";
import { Card } from "@/components/ui";
import { FOOD_AREA_COLOR, FOOD_AREA_LABEL, FoodMap } from "@/components/food-map";
import type { FoodGuide, FoodSpot } from "@/lib/trips";

function FoodCard({
  spot,
  active,
  onSelect,
}: {
  spot: FoodSpot;
  active: boolean;
  onSelect: (spot: FoodSpot) => void;
}) {
  return (
    <button type="button" onClick={() => onSelect(spot)} className="text-left">
      <Card
        className={`h-full p-5 transition-colors ${
          active ? "border-mint/50 ring-1 ring-inset ring-mint/20" : "hover:border-slate-300"
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-start gap-2.5">
            <span
              className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white"
              style={{ backgroundColor: FOOD_AREA_COLOR[spot.area] }}
            >
              {spot.no}
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold leading-snug text-slate-900">{spot.name}</h3>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-500">{spot.nameLocal}</p>
            </div>
          </div>
          {spot.approx ? (
            <span className="shrink-0 rounded border border-line bg-panel-2 px-1.5 py-0.5 text-[10px] text-slate-500">
              위치 추정
            </span>
          ) : null}
        </div>

        <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px]">
          <span className="text-sky">{spot.distanceLabel}</span>
          <span className="text-slate-300">|</span>
          <span className="text-amber">{spot.price}</span>
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-slate-500">
          <span
            className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5"
            style={{ backgroundColor: `${FOOD_AREA_COLOR[spot.area]}14`, color: FOOD_AREA_COLOR[spot.area] }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: FOOD_AREA_COLOR[spot.area] }}
            />
            {spot.areaLabel}
          </span>
          <span>{spot.cuisine}</span>
          {spot.rating ? <span className="text-slate-400">★ {spot.rating}</span> : null}
          {spot.hours ? <span className="text-slate-400">{spot.hours}</span> : null}
        </div>

        <ul className="mt-2.5 space-y-1 border-t border-line pt-2.5">
          {spot.menus.map((menu) => (
            <li key={`${spot.id}-${menu.ko}`} className="flex gap-2 text-[11px] leading-snug">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-slate-300" />
              <span className="min-w-0">
                <span className="text-slate-700">{menu.ko}</span>
                {menu.local ? (
                  <span className="ml-1.5 text-slate-400">{menu.local}</span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-2.5 text-[11px] leading-relaxed text-slate-500">{spot.note}</p>

        <p className="mt-2 flex flex-wrap gap-1.5">
          {spot.tags.map((tag) => (
            <span
              key={`${spot.id}-${tag}`}
              className="rounded border border-line bg-white px-1.5 py-0.5 text-[10px] text-slate-600"
            >
              {tag}
            </span>
          ))}
        </p>
      </Card>
    </button>
  );
}

export function FoodSection({ guide }: { guide: FoodGuide }) {
  const [active, setActive] = useState<string | null>(null);
  const [view, setView] = useState<"near" | "all">("near");
  // 보기 전환·선택 해제 때 지도를 다시 만들어 현재 보기에 맞춰 맞춤
  const [epoch, setEpoch] = useState(0);

  const nearCount = guide.spots.filter((spot) => spot.area !== "downtown").length;
  const walking = guide.spots.filter((spot) => (spot.walkMin ?? 99) <= 15).length;

  function select(spot: FoodSpot, scroll = true) {
    setActive(spot.id);
    if (spot.area === "downtown" && view !== "all") setView("all");
    document
      .getElementById("food-map")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function deselect() {
    setActive(null);
    setEpoch((value) => value + 1);
  }

  return (
    <div>
      <div className="grid gap-3 lg:grid-cols-[1.7fr_1fr]">
        <Card className="overflow-hidden">
          <div id="food-map">
            <FoodMap
              key={`${view}-${epoch}`}
              guide={guide}
              active={active}
              view={view}
              onSelect={(id) => (id ? setActive(id) : deselect())}
              onViewChange={(next) => {
                setView(next);
                setActive(null);
                setEpoch((value) => value + 1);
              }}
            />
          </div>
          <p className="border-t border-line px-3.5 py-2 text-[11px] leading-relaxed text-slate-500">
            마커나 카드를 누르면 해당 식당이 확대되고 팝업에 대표 메뉴·1인 가격이
            열립니다. 색은 이동권(🟠 도보권 · 🟢 완다플라자 · 🔵 소프트웨어파크 · 🔴
            시내)을 뜻하고, 기본 화면은 호텔 주변 {nearCount}곳만 보여 줍니다. 1번
            Le Chinois는 호텔 3층이라 🏨와 같은 자리에 있습니다.
          </p>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2">
            <span className="text-base">🍽️</span>
            <h3 className="text-sm font-semibold text-slate-900">고르는 법</h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">{guide.summary}</p>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-line bg-panel-2 px-3 py-2">
              <p className="text-[10px] uppercase tracking-wider text-slate-500">도보 15분 이내</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900">{walking}곳</p>
            </div>
            <div className="rounded-lg border border-line bg-panel-2 px-3 py-2">
              <p className="text-[10px] uppercase tracking-wider text-slate-500">1인 ¥50 이하</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900">3곳</p>
            </div>
          </div>

          <ul className="mt-3 space-y-1.5">
            {guide.tips.map((tip) => (
              <li key={tip} className="flex gap-2 text-xs leading-relaxed text-slate-600">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-mint" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {guide.spots.map((spot) => (
          <FoodCard
            key={spot.id}
            spot={spot}
            active={spot.id === active}
            onSelect={(selected) => select(selected)}
          />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
          {Object.entries(FOOD_AREA_LABEL).map(([area, label]) => (
            <span key={area} className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: FOOD_AREA_COLOR[area as keyof typeof FOOD_AREA_COLOR] }}
              />
              {label}
            </span>
          ))}
        </p>
        <p className="text-[11px] text-slate-400">{guide.source}</p>
      </div>
    </div>
  );
}
