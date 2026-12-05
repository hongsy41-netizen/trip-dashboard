// 공항 ↔ 호텔을 무료 일반도로(국도 10호선 경유)로 다시 받아 golf-routes.json 을 갱신합니다.
import { readFileSync, writeFileSync } from "node:fs";

const airport = [131.033516, 33.839009];
const kanda = [130.978851, 33.785001]; // 국도 10호선 · 가안다(苅田)역 앞 경유점
const hotel = [130.972976, 33.727744];

const url = `https://router.project-osrm.org/route/v1/driving/${airport[0]},${airport[1]};${kanda[0]},${kanda[1]};${hotel[0]},${hotel[1]}?overview=full&geometries=geojson&steps=true`;
const json = await (await fetch(url)).json();
const route = json.routes[0];
console.log(
  `airport->kanda->hotel: ${(route.distance / 1000).toFixed(1)}km ${Math.round(route.duration / 60)}min`,
);
for (const leg of route.legs) {
  for (const s of leg.steps) {
    if ((s.distance || 0) > 400) console.log("  ", s.ref || s.name || "(unnamed)", (s.distance / 1000).toFixed(1) + "km");
  }
}

function rdp(points, eps) {
  if (points.length < 3) return points;
  const [x1, y1] = points[0];
  const [x2, y2] = points[points.length - 1];
  let maxD = 0;
  let idx = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const [x0, y0] = points[i];
    const num = Math.abs((y2 - y1) * x0 - (x2 - x1) * y0 + x2 * y1 - y2 * x1);
    const den = Math.hypot(y2 - y1, x2 - x1) || 1e-12;
    const d = num / den;
    if (d > maxD) {
      maxD = d;
      idx = i;
    }
  }
  if (maxD > eps) {
    const left = rdp(points.slice(0, idx + 1), eps);
    const right = rdp(points.slice(idx), eps);
    return left.slice(0, -1).concat(right);
  }
  return [points[0], points[points.length - 1]];
}

const coords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
const simplified = rdp(coords, 0.00025);

const file = "scripts/golf-routes.json";
const data = JSON.parse(readFileSync(file, "utf8"));
data["airport-hotel"] = {
  distanceKm: +(route.distance / 1000).toFixed(1),
  durationMin: Math.round(route.duration / 60),
  points: coords.length,
  kept: simplified.length,
  geometry: simplified.map(([lat, lng]) => [+lat.toFixed(5), +lng.toFixed(5)]),
};
writeFileSync(file, JSON.stringify(data, null, 1) + "\n");
console.log("updated", file, "points", simplified.length);
