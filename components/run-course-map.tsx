"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type { LayerGroup, Map as LeafletMap, Marker, Polygon } from "leaflet";
import type { RunCourse, RunningPlan } from "@/lib/trips";

type CourseLayer = { polygon: Polygon; marker: Marker; bounds: ReturnType<Polygon["getBounds"]> };

function popupHtml(
  eyebrow: string,
  title: string,
  meta: string,
  body: string,
  extra?: string,
): string {
  return `
    <div style="min-width:200px;max-width:260px;font-family:inherit;color:#1e293b;line-height:1.5">
      <div style="font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#0f9d6b;font-weight:700">${eyebrow}</div>
      <div style="margin-top:2px;font-size:14px;font-weight:700;color:#0f172a">${title}</div>
      ${meta ? `<div style="margin-top:3px;font-size:11px;color:#64748b">${meta}</div>` : ""}
      ${extra ? `<div style="margin-top:2px;font-size:11px;color:#64748b">${extra}</div>` : ""}
      <div style="margin-top:8px;padding-top:8px;border-top:1px solid #e2e8f0;font-size:11px;color:#475569">${body}</div>
    </div>`;
}

function numberIconHtml(course: RunCourse): string {
  return `<div style="display:grid;place-items:center;width:26px;height:26px;border-radius:999px;background:${course.color};color:#fff;font:700 12px/1 sans-serif;border:2px solid #fff;box-shadow:0 4px 10px -4px rgba(15,23,42,.55)">${course.label}</div>`;
}

function stepIconHtml(label: string, color: string): string {
  const short = label.length > 2 ? label.slice(0, 2) : label;
  return `<div style="display:grid;place-items:center;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:#fff;color:${color};font:700 10px/1 sans-serif;border:2px solid ${color};box-shadow:0 3px 8px -4px rgba(15,23,42,.5);white-space:nowrap">${short}</div>`;
}

function arrowIconHtml(color: string, degrees: number): string {
  return `<div style="width:16px;height:16px;display:grid;place-items:center;transform:rotate(${degrees}deg);color:${color};font:700 13px/1 sans-serif;opacity:.95">➤</div>`;
}

function haversine(a: [number, number], b: [number, number]): number {
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]);
  const dLon = toRad(b[1] - a[1]);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function pointAtFraction(route: [number, number][], frac: number): {
  point: [number, number];
  bearing: number;
} {
  const segs: number[] = [];
  let total = 0;
  for (let i = 0; i < route.length - 1; i += 1) {
    const d = haversine(route[i], route[i + 1]);
    segs.push(d);
    total += d;
  }
  const target = total * Math.min(Math.max(frac, 0), 1);
  let walked = 0;
  for (let i = 0; i < segs.length; i += 1) {
    if (walked + segs[i] >= target) {
      const t = segs[i] === 0 ? 0 : (target - walked) / segs[i];
      const [aLat, aLon] = route[i];
      const [bLat, bLon] = route[i + 1];
      const east = (bLon - aLon) * Math.cos((aLat * Math.PI) / 180);
      const north = bLat - aLat;
      const bearing = (Math.atan2(east, north) * 180) / Math.PI;
      return {
        point: [aLat + (bLat - aLat) * t, aLon + (bLon - aLon) * t],
        bearing,
      };
    }
    walked += segs[i];
  }
  return { point: route[route.length - 1], bearing: 0 };
}

export function RunCourseMap({
  plan,
  active,
  onSelect,
}: {
  plan: RunningPlan;
  active: string | null;
  onSelect: (id: string | null) => void;
}) {
  const holderRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const layersRef = useRef<Map<string, CourseLayer> | null>(null);
  const stepLayerRef = useRef<LayerGroup | null>(null);
  const stepsRef = useRef<{
    L: typeof import("leaflet");
    steps: Map<string, Marker[]>;
  } | null>(null);
  const fitAllRef = useRef<(() => void) | null>(null);
  const fitCourseRef = useRef<((id: string) => void) | null>(null);
  const [ready, setReady] = useState(false);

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

      const bounds = L.latLngBounds([]);

      const hotelIcon = L.divIcon({
        className: "",
        html: `<div style="display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:#ffffff;border:2px solid #0f9d6b;box-shadow:0 6px 14px -6px rgba(15,23,42,.5);font-size:15px">🏨</div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -14],
      });

      L.marker(plan.hotel.coords, {
        icon: hotelIcon,
        title: plan.hotel.name,
        zIndexOffset: 600,
      })
        .addTo(map)
        .bindPopup(
          popupHtml(
            "숙소 · 출발점",
            plan.hotel.name,
            "无锡新湖铂尔曼大酒店",
            "모든 코스의 출발·복귀 지점. 1층 로비에서 스트레칭 후 출발하고, 7층 실내 25m 수영장·피트니스도 이용할 수 있습니다.",
            "31.4905, 120.3635",
          ),
        );
      bounds.extend(plan.hotel.coords);

      const entries = new Map<string, CourseLayer>();
      const stepLayer = L.layerGroup().addTo(map);
      stepLayerRef.current = stepLayer;
      const stepStore = new Map<string, Marker[]>();

      plan.courses.forEach((course) => {
        const polygon = L.polygon(course.route, {
          color: course.color,
          weight: 4,
          opacity: 0.55,
          fillColor: course.color,
          fillOpacity: 0.06,
          lineJoin: "round",
        }).addTo(map);

        const markerPoint = pointAtFraction(course.route, 0.22).point;
        const marker = L.marker(markerPoint, {
          icon: L.divIcon({
            className: "",
            html: numberIconHtml(course),
            iconSize: [26, 26],
            iconAnchor: [13, 13],
            popupAnchor: [0, -12],
          }),
          title: course.name,
        }).addTo(map);

        const html = popupHtml(
          `코스 ${course.label}`,
          course.name,
          course.nameLocal ?? "",
          course.note,
          `${course.distance} · ${course.access}`,
        );
        marker.bindPopup(html);
        polygon.bindPopup(html);

        entries.set(course.id, {
          polygon,
          marker,
          bounds: polygon.getBounds(),
        });
        bounds.extend(polygon.getBounds());

        // 동선: 출발/복귀 · 반환점 · 방향 화살표
        const start: [number, number] = course.route[0];
        let farIndex = 0;
        let farDist = -1;
        course.route.forEach((pt, idx) => {
          const d = haversine(plan.hotel.coords, pt);
          if (d > farDist) {
            farDist = d;
            farIndex = idx;
          }
        });

        const courseSteps: Marker[] = [];
        courseSteps.push(
          L.marker(start, {
            icon: L.divIcon({
              className: "",
              html: stepIconHtml("출발·복귀", course.color),
              iconSize: [46, 22],
              iconAnchor: [23, 30],
            }),
            zIndexOffset: 400,
            title: "출발·복귀",
          }),
        );
        courseSteps.push(
          L.marker(course.route[farIndex], {
            icon: L.divIcon({
              className: "",
              html: stepIconHtml("반환", course.color),
              iconSize: [34, 22],
              iconAnchor: [17, 30],
            }),
            zIndexOffset: 400,
            title: "반환점",
          }),
        );
        [0.3, 0.55, 0.8].forEach((frac) => {
          const { point, bearing } = pointAtFraction(course.route, frac);
          courseSteps.push(
            L.marker(point, {
              icon: L.divIcon({
                className: "",
                html: arrowIconHtml(course.color, 90 - bearing),
                iconSize: [16, 16],
                iconAnchor: [8, 8],
              }),
              interactive: false,
            }),
          );
        });
        stepStore.set(course.id, courseSteps);
      });

      map.fitBounds(bounds, { padding: [28, 28] });
      fitAllRef.current = () => map.fitBounds(bounds, { padding: [28, 28] });
      fitCourseRef.current = (id: string) => {
        const entry = entries.get(id);
        if (!entry) return;
        map.flyToBounds(entry.bounds, {
          padding: [44, 44],
          maxZoom: 15,
          duration: 0.6,
        });
      };

      L.control.scale({ imperial: false, position: "bottomleft" }).addTo(map);
      window.setTimeout(() => map.invalidateSize(), 80);

      layersRef.current = entries;
      stepsRef.current = { L, steps: stepStore };
      if (!cancelled) setReady(true);
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      layersRef.current = null;
      stepLayerRef.current = null;
      stepsRef.current = null;
      fitAllRef.current = null;
      fitCourseRef.current = null;
      setReady(false);
    };
  }, [plan]);

  useEffect(() => {
    if (!ready) return;
    const entries = layersRef.current;
    const steps = stepsRef.current;
    const stepLayer = stepLayerRef.current;
    const map = mapRef.current;
    if (!entries || !steps || !stepLayer || !map) return;

    entries.forEach((entry, id) => {
      const isActive = id === active;
      entry.polygon.setStyle({
        weight: active === null ? 4 : isActive ? 7 : 3,
        opacity: active === null ? 0.55 : isActive ? 1 : 0.3,
        fillOpacity: active === null ? 0.06 : isActive ? 0.16 : 0.03,
      });
      if (isActive) {
        entry.polygon.bringToFront();
      }
    });

    stepLayer.clearLayers();
    if (active) {
      const activeSteps = steps.steps.get(active) ?? [];
      activeSteps.forEach((marker) => marker.addTo(stepLayer));
      fitCourseRef.current?.(active);
      map.closePopup();
    } else {
      fitAllRef.current?.();
    }
  }, [active, ready]);

  return (
    <div>
      <div className="relative">
        <div
          ref={holderRef}
          className="h-[360px] w-full bg-panel-2 sm:h-[440px]"
          role="img"
          aria-label="우시 새벽 10km 러닝 코스 5곳 지도"
        />
        {!ready ? (
          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-panel-2/70">
            <span className="text-xs text-slate-500">지도 불러오는 중…</span>
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-line px-3.5 py-3">
        <button
          type="button"
          onClick={() => onSelect(null)}
          className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
            active === null
              ? "border-slate-900 bg-slate-900 text-white"
              : "border-line bg-white text-slate-600 hover:border-slate-300"
          }`}
        >
          전체 보기
        </button>
        {plan.courses.map((course) => (
          <button
            key={course.id}
            type="button"
            onClick={() => onSelect(course.id)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
              active === course.id
                ? "border-slate-300 bg-panel-2 text-slate-900"
                : "border-line bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
            }`}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: course.color }}
            />
            {course.label} {course.name.split(" · ")[0]}
          </button>
        ))}
      </div>
    </div>
  );
}
