// 유쿠하시 여행 지도용 실제 도로 경로 좌표를 OSRM에서 받아 JSON으로 저장합니다.
// 실행: node scripts/fetch-golf-routes.mjs > scripts/golf-routes.json
const pts = {
  hotel: [130.972976, 33.727744],
  airport: [131.033516, 33.839009],
  katsuyama: [130.927332, 33.683449],
  kyoto: [130.965386, 33.651163],
  suonada: [131.061375, 33.617328],
};
const legs = [
  ["airport", "hotel"],
  ["hotel", "katsuyama"],
  ["hotel", "kyoto"],
  ["hotel", "suonada"],
];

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

const out = {};
for (const [a, b] of legs) {
  const url = `https://router.project-osrm.org/route/v1/driving/${pts[a][0]},${pts[a][1]};${pts[b][0]},${pts[b][1]}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  const json = await res.json();
  const route = json.routes[0];
  const coords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
  const simplified = rdp(coords, 0.00025);
  out[`${a}-${b}`] = {
    distanceKm: +(route.distance / 1000).toFixed(1),
    durationMin: Math.round(route.duration / 60),
    points: coords.length,
    kept: simplified.length,
    geometry: simplified.map(([lat, lng]) => [+lat.toFixed(5), +lng.toFixed(5)]),
  };
}
console.log(JSON.stringify(out, null, 1));
