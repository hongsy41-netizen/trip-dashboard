"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type { LayerGroup, Map as LeafletMap, Marker } from "leaflet";
import type { FoodArea, FoodGuide, FoodSpot } from "@/lib/trips";

export const FOOD_AREA_COLOR: Record<FoodArea, string> = {
  hotel: "#b06a12",
  wanda: "#0f9d6b",
  software: "#0b7fc4",
  downtown: "#d92d52",
};

export const FOOD_AREA_LABEL: Record<FoodArea, string> = {
  hotel: "도보권",
  wanda: "완다플라자",
  software: "소프트웨어파크",
  downtown: "시내",
};

function popupHtml(spot: FoodSpot): string {
  const menus = spot.menus
    .map(
      (menu) =>
        `<li style="display:flex;gap:6px"><span style="color:#0f172a">${menu.ko}</span>${
          menu.local
            ? `<span style="color:#94a3b8">${menu.local}</span>`
            : ""
        }</li>`,
    )
    .join("");

  return `
    <div style="min-width:210px;max-width:270px;font-family:inherit;color:#1e293b;line-height:1.5">
      <div style="display:flex;align-items:center;gap:6px">
        <span style="display:grid;place-items:center;width:20px;height:20px;border-radius:999px;background:${
          FOOD_AREA_COLOR[spot.area]
        };color:#fff;font:700 11px/1 sans-serif">${spot.no}</span>
        <span style="font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#0f9d6b;font-weight:700">${spot.areaLabel}</span>
      </div>
      <div style="margin-top:4px;font-size:14px;font-weight:700;color:#0f172a">${spot.name}</div>
      <div style="margin-top:1px;font-size:11px;color:#64748b">${spot.nameLocal}</div>
      <div style="margin-top:4px;font-size:11px;color:#0e7490;font-weight:600">${spot.distanceLabel}</div>
      <div style="margin-top:2px;font-size:12px;font-weight:700;color:#b45309">${spot.price}</div>
      <ul style="margin:7px 0 0;padding:7px 0 0;border-top:1px solid #e2e8f0;list-style:none;font-size:11px;color:#475569;display:grid;gap:2px">${menus}</ul>
      <div style="margin-top:6px;font-size:10px;color:#64748b">${spot.tags.join(" · ")}</div>
    </div>`;
}

function numberIconHtml(spot: FoodSpot): string {
  return `<div style="display:grid;place-items:center;width:26px;height:26px;border-radius:999px;background:${
    FOOD_AREA_COLOR[spot.area]
  };color:#fff;font:700 12px/1 sans-serif;border:2px solid #fff;box-shadow:0 4px 10px -4px rgba(15,23,42,.55)">${spot.no}</div>`;
}

export function FoodMap({
  guide,
  active,
  view,
  onSelect,
  onViewChange,
}: {
  guide: FoodGuide;
  active: string | null;
  view: "near" | "all";
  onSelect: (id: string | null) => void;
  onViewChange: (view: "near" | "all") => void;
}) {
  const holderRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const markerLayerRef = useRef<LayerGroup | null>(null);
  const markersRef = useRef<Map<string, Marker>>(new Map());
  const boundsRef = useRef<{ near: ReturnType<Marker["getLatLng"]>[]; all: ReturnType<Marker["getLatLng"]>[] } | null>(
    null,
  );
  const fitRef = useRef<((mode: "near" | "all") => void) | null>(null);
  const [ready, setReady] = useState(false);

  // 보기 전환은 부모가 view를 바꾸고 지도를 새로 만들어 해당 보기에 맞춤
  function changeView(next: "near" | "all") {
    onViewChange(next);
  }

  useEffect(() => {
    let cancelled = false;
    const holder = holderRef.current;
    if (!holder) return;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled) return;

      const map = L.map(holder, {
        scrollWheelZoom: false,
        zoomSnap: 0.25,
        minZoom: 11,
        maxZoom: 17,
      });
      mapRef.current = map;

      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 17,
          maxNativeZoom: 16,
          attribution:
            'Tiles &copy; <a href="https://www.esri.com/">Esri</a> — Esri, HERE, Garmin, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        },
      ).addTo(map);

      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}",
        { maxZoom: 17, maxNativeZoom: 16 },
      ).addTo(map);

      const hotelIcon = L.divIcon({
        className: "",
        html: `<div style="display:grid;place-items:center;width:34px;height:34px;border-radius:11px;background:#ffffff;border:2px solid #0f9d6b;box-shadow:0 6px 14px -6px rgba(15,23,42,.5);font-size:16px">🏨</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -15],
      });

      L.marker(guide.hotel.coords, {
        icon: hotelIcon,
        title: guide.hotel.name,
        zIndexOffset: 700,
      })
        .addTo(map)
        .bindPopup(
          `<div style="min-width:180px;font-family:inherit;color:#1e293b;line-height:1.5">
            <div style="font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#0f9d6b;font-weight:700">숙소 · 기준점</div>
            <div style="margin-top:2px;font-size:14px;font-weight:700;color:#0f172a">${guide.hotel.name}</div>
            <div style="margin-top:2px;font-size:11px;color:#64748b">无锡新湖铂尔曼大酒店 · ${guide.hotel.coords[0].toFixed(4)}, ${guide.hotel.coords[1].toFixed(4)}</div>
            <div style="margin-top:8px;padding-top:8px;border-top:1px solid #e2e8f0;font-size:11px;color:#475569">모든 거리·도보 시간은 이 지점 기준입니다.</div>
          </div>`,
        );

      const layer = L.layerGroup().addTo(map);
      markerLayerRef.current = layer;
      const markers = new Map<string, Marker>();

      guide.spots.forEach((spot) => {
        const popup = popupHtml(spot);
        const marker = L.marker(spot.coords, {
          icon: L.divIcon({
            className: "",
            html: numberIconHtml(spot),
            iconSize: [26, 26],
            iconAnchor: [13, 13],
            popupAnchor: [0, -12],
          }),
          title: `${spot.name} · ${spot.nameLocal}`,
        });
        marker.bindPopup(popup);
        marker.on("click", () => onSelect(spot.id));
        marker.addTo(layer);
        markers.set(spot.id, marker);
      });

      const hotelPoint = L.latLng(guide.hotel.coords);
      const nearPoints = [hotelPoint, ...guide.spots.filter((s) => s.area !== "downtown").map((s) => L.latLng(s.coords))];
      const allPoints = [hotelPoint, ...guide.spots.map((s) => L.latLng(s.coords))];
      boundsRef.current = { near: nearPoints, all: allPoints };

      fitRef.current = (mode: "near" | "all") => {
        const points = mode === "all" ? allPoints : nearPoints;
        map.fitBounds(L.latLngBounds(points), { padding: [34, 34], maxZoom: 16 });
      };

      fitRef.current(view);
      L.control.scale({ imperial: false, position: "bottomleft" }).addTo(map);
      window.setTimeout(() => map.invalidateSize(), 80);

      markersRef.current = markers;
      if (!cancelled) setReady(true);
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      markerLayerRef.current = null;
      markersRef.current = new Map();
      boundsRef.current = null;
      fitRef.current = null;
      setReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guide]);

  // 보기 전환: 호텔 주변 / 전체
  useEffect(() => {
    if (!ready) return;
    const map = mapRef.current;
    const layer = markerLayerRef.current;
    const markers = markersRef.current;
    if (!map || !layer || !markers.size) return;

    layer.clearLayers();
    guide.spots.forEach((spot) => {
      if (view === "near" && spot.area === "downtown") return;
      markers.get(spot.id)?.addTo(layer);
    });

    if (!active) {
      map.stop();
      fitRef.current?.(view);
    }
  }, [view, ready, guide, active]);

  // 선택한 맛집으로 이동
  useEffect(() => {
    if (!ready) return;
    const map = mapRef.current;
    const marker = active ? markersRef.current.get(active) : null;
    if (!map) return;

    const spot = active ? guide.spots.find((item) => item.id === active) : null;
    const hiddenHere = !spot || (view === "near" && spot.area === "downtown");

    if (!marker || hiddenHere) {
      map.closePopup();
      map.stop();
      fitRef.current?.(view);
      return;
    }

    map.flyTo(marker.getLatLng(), 16, { duration: 0.6 });
    marker.openPopup();
  }, [active, ready, view, guide]);

  return (
    <div>
      <div className="relative">        <div
          ref={holderRef}
          className="h-[340px] w-full bg-panel-2 sm:h-[430px]"
          role="img"
          aria-label="풀만 우시 뉴 레이크 주변 맛집 지도"
        />
        {!ready ? (
          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-panel-2/70">
            <span className="text-xs text-slate-500">지도 불러오는 중…</span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-line px-3.5 py-3">
        <button
          type="button"
          onClick={() => changeView("near")}
          className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
            view === "near"
              ? "border-slate-900 bg-slate-900 text-white"
              : "border-line bg-white text-slate-600 hover:border-slate-300"
          }`}
        >
          호텔 주변만
        </button>
        <button
          type="button"
          onClick={() => changeView("all")}
          className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
            view === "all"
              ? "border-slate-900 bg-slate-900 text-white"
              : "border-line bg-white text-slate-600 hover:border-slate-300"
          }`}
        >
          시내까지 전체
        </button>
        <span className="mx-1 h-4 w-px bg-line" />
        {(
          Object.keys(FOOD_AREA_COLOR) as FoodArea[]
        ).map((area) => (
          <span key={area} className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: FOOD_AREA_COLOR[area] }} />
            {FOOD_AREA_LABEL[area]}
          </span>
        ))}
        <button
          type="button"
          onClick={() => onSelect(null)}
          className={`ml-auto rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
            active === null
              ? "border-slate-300 bg-panel-2 text-slate-900"
              : "border-line bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
          }`}
        >
          선택 해제
        </button>
      </div>
    </div>
  );
}
