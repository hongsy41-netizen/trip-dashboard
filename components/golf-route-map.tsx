"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type { Map as LeafletMap } from "leaflet";
import type { GolfCourseMap } from "@/lib/yukuhashi-map";

const HOTEL_COORDS: [number, number] = [33.727744, 130.972976];
const HOTEL_NAME = "호텔 루트-인 유쿠하시";

function markerHtml(icon: string, color: string, size: number): string {
  return `<div style="display:grid;place-items:center;width:${size}px;height:${size}px;border-radius:999px;background:#ffffff;border:2.5px solid ${color};box-shadow:0 10px 22px -10px rgba(15,23,42,.65);font-size:${Math.round(
    size * 0.5,
  )}px;line-height:1">${icon}</div>`;
}

export function GolfRouteMap({ course }: { course: GolfCourseMap }) {
  const holderRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);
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
        zoomControl: false,
        attributionControl: true,
        minZoom: 10,
        maxZoom: 17,
      });
      mapRef.current = instance;

      L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
        maxZoom: 19,
        subdomains: "abcd",
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      }).addTo(instance);

      // 실제 도로를 따라가는 경로 — 흰 테두리 위에 파란 선
      L.polyline(course.geometry, {
        color: "#ffffff",
        weight: 9,
        opacity: 0.95,
        lineCap: "round",
        lineJoin: "round",
      }).addTo(instance);
      L.polyline(course.geometry, {
        color: "#1d4ed8",
        weight: 4.5,
        opacity: 0.92,
        lineCap: "round",
        lineJoin: "round",
      }).addTo(instance);

      // 소요시간 말풍선 (파란 배지)
      const chipIndex = Math.min(
        course.geometry.length - 1,
        Math.floor(course.geometry.length * 0.55),
      );
      L.marker(course.geometry[chipIndex], {
        interactive: false,
        keyboard: false,
        zIndexOffset: 400,
        icon: L.divIcon({
          className: "",
          html: `<div style="transform:translate(-50%,-50%);white-space:nowrap;background:#1d4ed8;border:2px solid #ffffff;border-radius:999px;padding:3px 11px;font:800 13px/1.4 sans-serif;color:#ffffff;box-shadow:0 10px 20px -10px rgba(29,78,216,.85)">🚗 ${course.timeLabel}</div>`,
          iconSize: [0, 0],
          iconAnchor: [0, 0],
        }),
      }).addTo(instance);

      // 출발 — 호텔
      L.marker(HOTEL_COORDS, {
        icon: L.divIcon({
          className: "",
          html: markerHtml("🏨", "#0f9d6b", 32),
          iconSize: [32, 32],
          iconAnchor: [16, 16],
        }),
        title: HOTEL_NAME,
        zIndexOffset: 600,
      })
        .addTo(instance)
        .bindTooltip(
          `<span style="font-weight:800;color:#0f172a">출발</span> <span style="font-weight:700;color:#0f9d6b">호텔</span>`,
          {
            permanent: true,
            direction: "left",
            offset: [-12, 0],
            className: "map-pin-label",
            opacity: 1,
          },
        );

      // 도착 — 골프장
      L.marker(course.coords, {
        icon: L.divIcon({
          className: "",
          html: markerHtml("⛳", "#b06a12", 38),
          iconSize: [38, 38],
          iconAnchor: [19, 19],
        }),
        title: course.course,
        zIndexOffset: 600,
      })
        .addTo(instance)
        .bindTooltip(
          `<span style="font-weight:800;color:#0f172a">도착</span> <span style="font-weight:700;color:#b06a12">${course.course}</span>`,
          {
            permanent: true,
            direction: "top",
            offset: [0, -16],
            className: "map-pin-label",
            opacity: 1,
          },
        );

      instance.fitBounds(L.latLngBounds(course.geometry), {
        padding: [46, 46],
        maxZoom: 14,
      });
      window.setTimeout(() => instance.invalidateSize(), 90);

      if (!cancelled) setReady(true);
    })();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
      setReady(false);
    };
  }, [course]);

  return (
    <div className="relative">
      <div
        ref={holderRef}
        className="h-[200px] w-full bg-panel-2 sm:h-[230px]"
        role="img"
        aria-label={`호텔 루트인 유쿠하시에서 ${course.course}까지 자동차 경로 지도`}
      />
      {!ready ? (
        <div className="pointer-events-none absolute inset-0 grid place-items-center bg-panel-2/70">
          <span className="text-xs text-slate-500">지도 불러오는 중…</span>
        </div>
      ) : null}
    </div>
  );
}
