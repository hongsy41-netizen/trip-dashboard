"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap } from "leaflet";
import type { LocationKind, TripLocationMap, TripMapSpot } from "@/lib/yukuhashi-map";

const KIND_COLOR: Record<LocationKind, string> = {
  airport: "#0b7fc4",
  hotel: "#0f9d6b",
  golf: "#b06a12",
};

const KIND_LABEL: Record<LocationKind, string> = {
  airport: "공항",
  hotel: "숙소 (기준점)",
  golf: "골프장",
};

const LABEL_DIRECTION: Record<TripMapSpot["labelSide"], "left" | "right" | "top" | "bottom"> = {
  left: "left",
  right: "right",
  top: "top",
  bottom: "bottom",
};

const LABEL_OFFSET: Record<TripMapSpot["labelSide"], [number, number]> = {
  left: [-14, 0],
  right: [14, 0],
  top: [0, -16],
  bottom: [0, 16],
};

function pinHtml(spot: TripMapSpot): string {
  const size = spot.kind === "hotel" ? 42 : 36;
  const color = KIND_COLOR[spot.kind];
  return `<div style="display:grid;place-items:center;width:${size}px;height:${size}px;border-radius:999px;background:#ffffff;border:2.5px solid ${color};box-shadow:0 10px 22px -10px rgba(15,23,42,.65);font-size:${Math.round(
    size * 0.48,
  )}px;line-height:1">${spot.icon}</div>`;
}

function labelHtml(spot: TripMapSpot): string {
  const color = KIND_COLOR[spot.kind];
  return `<span style="display:inline-flex;align-items:center;gap:5px"><span style="display:inline-grid;place-items:center;width:17px;height:17px;border-radius:999px;background:${color};color:#fff;font:800 10px/1 sans-serif">${spot.order}</span><span style="font-weight:800;color:#0f172a">${spot.name}</span><span style="font-weight:600;color:#64748b">${spot.caption}</span></span>`;
}

function midPoint(geometry: [number, number][]): [number, number] {
  const index = Math.min(geometry.length - 1, Math.floor(geometry.length * 0.55));
  return geometry[index];
}

export function TripOverviewMap({ data }: { data: TripLocationMap }) {
  const holderRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const resetRef = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const holder = holderRef.current;
    if (!holder) return;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !holderRef.current) return;

      const instance = L.map(holder, {
        scrollWheelZoom: false,
        zoomSnap: 0.25,
        minZoom: 9,
        maxZoom: 17,
        zoomControl: true,
      });
      mapRef.current = instance;

      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
        {
          maxZoom: 19,
          subdomains: "abcd",
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        },
      ).addTo(instance);

      // 호텔을 중심으로 공항·골프장을 잇는 실제 도로 경로
      data.spots.forEach((spot) => {
        if (!spot.geometry?.length) return;
        const color = KIND_COLOR[spot.kind];
        L.polyline(spot.geometry, {
          color: "#ffffff",
          weight: 9,
          opacity: 0.95,
          lineCap: "round",
          lineJoin: "round",
        }).addTo(instance);
        L.polyline(spot.geometry, {
          color,
          weight: 4.5,
          opacity: 0.9,
          dashArray: spot.kind === "airport" ? "9 8" : undefined,
          lineCap: "round",
          lineJoin: "round",
        }).addTo(instance);

        if (spot.routeChip) {
          L.marker(midPoint(spot.geometry), {
            interactive: false,
            keyboard: false,
            zIndexOffset: 350,
            icon: L.divIcon({
              className: "",
              html: `<div style="transform:translate(-50%,-50%);white-space:nowrap;background:rgba(255,255,255,.97);border:1.5px solid ${color};border-radius:999px;padding:2px 9px;font:800 11.5px/1.5 sans-serif;color:${color};box-shadow:0 6px 14px -8px rgba(15,23,42,.65)">${spot.routeChip}</div>`,
              iconSize: [0, 0],
              iconAnchor: [0, 0],
            }),
          }).addTo(instance);
        }
      });

      // 5곳 마커 — 이름표를 항상 띄워 둡니다
      data.spots.forEach((spot) => {
        L.marker(spot.coords, {
          icon: L.divIcon({
            className: "",
            html: pinHtml(spot),
            iconSize: spot.kind === "hotel" ? [42, 42] : [36, 36],
            iconAnchor: spot.kind === "hotel" ? [21, 21] : [18, 18],
          }),
          title: spot.name,
          zIndexOffset: spot.kind === "hotel" ? 600 : 500,
        })
          .addTo(instance)
          .bindTooltip(labelHtml(spot), {
            permanent: true,
            direction: LABEL_DIRECTION[spot.labelSide],
            offset: LABEL_OFFSET[spot.labelSide],
            className: "map-pin-label",
            opacity: 1,
          });
      });

      const fit = () => {
        instance.fitBounds(L.latLngBounds(data.spots.map((spot) => spot.coords)), {
          padding: [58, 58],
          maxZoom: 13,
        });
      };
      resetRef.current = fit;
      fit();
      L.control.scale({ imperial: false, position: "bottomleft" }).addTo(instance);
      window.setTimeout(() => instance.invalidateSize(), 90);

      if (!cancelled) setReady(true);
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      resetRef.current = null;
      setReady(false);
    };
  }, [data]);

  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_1px_2px_rgba(15,23,42,0.04),0_18px_36px_-28px_rgba(15,23,42,0.35)]">
      <div className="relative">
        <div
          ref={holderRef}
          className="h-[380px] w-full bg-panel-2 sm:h-[460px]"
          role="img"
          aria-label="기타큐슈공항 · 호텔 루트인 유쿠하시 · 골프장 3곳 위치 지도"
        />
        {!ready ? (
          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-panel-2/70">
            <span className="text-xs text-slate-500">지도 불러오는 중…</span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line px-4 py-3">
        {(Object.keys(KIND_COLOR) as LocationKind[]).map((kind) => (
          <span key={kind} className="inline-flex items-center gap-1.5 text-slate-600">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: KIND_COLOR[kind] }}
            />
            {KIND_LABEL[kind]}
          </span>
        ))}
        <span className="hidden text-slate-500 sm:inline">
          회색 점선은 공항 ↔ 호텔, 초록 선은 호텔 ↔ 골프장 길입니다
        </span>
        <button
          type="button"
          onClick={() => resetRef.current?.()}
          className="ml-auto inline-flex min-h-9 items-center rounded-full border border-line bg-white px-3 text-slate-700 transition-colors hover:border-sky/40 hover:text-sky"
        >
          전체 보기
        </button>
      </div>

      <div className="border-t border-line bg-panel-2/40 px-4 py-1.5 text-slate-500 sm:hidden">
        손가락으로 밀어 옮기고, 두 손가락으로 벌리면 확대됩니다
      </div>

      <div className="grid gap-2 border-t border-line p-4 sm:grid-cols-2">
        {data.legs.map((leg) => (
          <div
            key={leg.id}
            className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-xl border border-line bg-white px-4 py-3"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="text-lg" aria-hidden>
                {leg.fromIcon}
              </span>
              <span className="text-slate-500">→</span>
              <span className="text-lg" aria-hidden>
                {leg.toIcon}
              </span>
              <span className="min-w-0 font-semibold text-slate-900">
                {leg.fromName} → {leg.toName}
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              {leg.datesLabel ? (
                <span className="text-slate-500">{leg.datesLabel}</span>
              ) : null}
              <span className="font-mono text-lg font-bold text-slate-900">
                {leg.distanceLabel}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-bold ${
                  leg.tone === "sky" ? "bg-sky/10 text-sky" : "bg-mint/10 text-mint"
                }`}
              >
                {leg.timeLabel}
              </span>
            </div>
            <p className="w-full text-slate-500">{leg.roadLabel}</p>
          </div>
        ))}
      </div>

      <p className="border-t border-line px-4 py-3 text-slate-500">{data.source}</p>
    </section>
  );
}
