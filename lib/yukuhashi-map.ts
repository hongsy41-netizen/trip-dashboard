import routeData from "@/scripts/golf-routes.json";

/** [위도, 경도] */
export type MapCoords = [number, number];

type RawRoute = { distanceKm: number; durationMin: number; geometry: number[][] };
const ROUTES = routeData as unknown as Record<string, RawRoute>;

function routeGeometry(key: string): MapCoords[] {
  return ROUTES[key].geometry.map(([lat, lng]) => [lat, lng] as MapCoords);
}

export type LocationKind = "airport" | "hotel" | "golf";

export type TripMapSpot = {
  id: string;
  /** 지도 위 순서 배지 (1 공항 → 2 숙소 → 3~5 골프장) */
  order: number;
  kind: LocationKind;
  icon: string;
  name: string;
  nameLocal?: string;
  /** 이름 옆에 붙는 짧은 설명 (날짜·박수) */
  caption: string;
  coords: MapCoords;
  /** 라벨을 붙일 방향 — 겹치지 않게 지도에서 정한 값 */
  labelSide: "left" | "right" | "top" | "bottom";
  /** 호텔에서 이 지점으로 가는 실제 도로 경로 (공항·골프장만) */
  geometry?: MapCoords[];
  /** 경로선 위에 띄우는 짧은 소요시간 (공항·골프장만) */
  routeChip?: string;
};

export type TripMapLeg = {
  id: string;
  fromIcon: string;
  fromName: string;
  toIcon: string;
  toName: string;
  distanceLabel: string;
  timeLabel: string;
  roadLabel: string;
  datesLabel?: string;
  tone: "sky" | "mint";
};

export type TripLocationMap = {
  title: string;
  intro: string;
  spots: TripMapSpot[];
  legs: TripMapLeg[];
  /** 골프장별 호텔 출발 경로 (골프 카드에서 사용) */
  golfCourses: GolfCourseMap[];
  source: string;
};

export type GolfCourseMap = {
  id: string;
  /** GolfRound.course와 같은 이름으로 카드에서 찾습니다 */
  course: string;
  courseLocal: string;
  datesLabel: string;
  coords: MapCoords;
  distanceLabel: string;
  timeLabel: string;
  roadLabel: string;
  roadNote?: string;
  /** 지도에서 도착 이름표를 붙일 방향 (경로·소요시간 배지와 겹치지 않게) */
  labelSide: "left" | "right" | "top" | "bottom";
  geometry: MapCoords[];
  directionsUrl: string;
};

const HOTEL_COORDS: MapCoords = [33.727744, 130.972976];

function directionsUrl(coords: MapCoords): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${HOTEL_COORDS[0]},${HOTEL_COORDS[1]}&destination=${coords[0]},${coords[1]}&travelmode=driving`;
}

const KATSUYAMA_COORDS: MapCoords = [33.683449, 130.927332];
const KYOTO_COORDS: MapCoords = [33.651163, 130.965386];
const SUONADA_COORDS: MapCoords = [33.617328, 131.061375];

export const YUKUHASHI_GOLF_MAPS: GolfCourseMap[] = [
  {
    id: "katsuyama",
    course: "카츠야마고쇼CC",
    courseLocal: "勝山御所カントリークラブ",
    datesLabel: "3/23 · 3/26",
    coords: KATSUYAMA_COORDS,
    distanceLabel: "8.8km",
    timeLabel: "약 20분",
    roadLabel: "무료 일반도로 · 県道34호선 → 県道58호선",
    labelSide: "left",
    geometry: routeGeometry("hotel-katsuyama"),
    directionsUrl: directionsUrl(KATSUYAMA_COORDS),
  },
  {
    id: "kyoto",
    course: "교토CC",
    courseLocal: "京都カントリー倶楽部",
    datesLabel: "3/24",
    coords: KYOTO_COORDS,
    distanceLabel: "10.3km",
    timeLabel: "약 22분",
    roadLabel: "무료 일반도로 · 국도 496호선 → 県道240호선",
    labelSide: "left",
    geometry: routeGeometry("hotel-kyoto"),
    directionsUrl: directionsUrl(KYOTO_COORDS),
  },
  {
    id: "suonada",
    course: "스오나다CC",
    courseLocal: "周防灘カントリークラブ",
    datesLabel: "3/25",
    coords: SUONADA_COORDS,
    distanceLabel: "약 20km",
    timeLabel: "약 32~35분",
    roadLabel: "무료 일반도로 · 국도 10호선",
    labelSide: "right",
    geometry: routeGeometry("hotel-suonada"),
    directionsUrl: directionsUrl(SUONADA_COORDS),
  },
];

export function getGolfCourseMap(course: string): GolfCourseMap | undefined {
  return YUKUHASHI_GOLF_MAPS.find((item) => item.course === course);
}

export const YUKUHASHI_LOCATION_MAP: TripLocationMap = {
  title: "여행 전체 위치 한눈에 보기",
  intro:
    "① 기타큐슈공항에 내려 ② 호텔 루트-인 유쿠하시에서 4박 하시고, ③④⑤ 골프장 세 곳으로 다녀오는 길입니다. 선은 호텔에서 출발하는 자동차 길이고, 지도는 손가락으로 밀어 옮기거나 두 손가락으로 벌려 확대할 수 있습니다. 아래 골프장 카드의 '폰 구글맵 내비 시작' 버튼을 누르면 폰 구글맵이 바로 길 안내를 시작합니다.",
  spots: [
    {
      id: "airport",
      order: 1,
      kind: "airport",
      icon: "✈️",
      name: "기타큐슈공항 (KKJ)",
      nameLocal: "北九州空港",
      caption: "3/22 도착 · 3/26 출발",
      coords: [33.839009, 131.033516],
      labelSide: "right",
      geometry: routeGeometry("airport-hotel"),
      routeChip: "약 31분",
    },
    {
      id: "hotel",
      order: 2,
      kind: "hotel",
      icon: "🏨",
      name: "호텔 루트-인 유쿠하시",
      nameLocal: "ホテルルートイン行橋",
      caption: "숙소 · 4박",
      coords: HOTEL_COORDS,
      labelSide: "right",
    },
    {
      id: "katsuyama",
      order: 3,
      kind: "golf",
      icon: "⛳",
      name: "카츠야마고쇼CC",
      nameLocal: "勝山御所カントリークラブ",
      caption: "3/23 · 3/26",
      coords: KATSUYAMA_COORDS,
      labelSide: "left",
      geometry: routeGeometry("hotel-katsuyama"),
      routeChip: "약 20분",
    },
    {
      id: "kyoto",
      order: 4,
      kind: "golf",
      icon: "⛳",
      name: "교토CC",
      nameLocal: "京都カントリー倶楽部",
      caption: "3/24",
      coords: KYOTO_COORDS,
      labelSide: "bottom",
      geometry: routeGeometry("hotel-kyoto"),
      routeChip: "약 22분",
    },
    {
      id: "suonada",
      order: 5,
      kind: "golf",
      icon: "⛳",
      name: "스오나다CC",
      nameLocal: "周防灘カントリークラブ",
      caption: "3/25",
      coords: SUONADA_COORDS,
      labelSide: "right",
      geometry: routeGeometry("hotel-suonada"),
      routeChip: "약 32~35분",
    },
  ],
  legs: [
    {
      id: "airport",
      fromIcon: "✈️",
      fromName: "기타큐슈공항",
      toIcon: "🏨",
      toName: "호텔",
      distanceLabel: "16.6km",
      timeLabel: "약 31분",
      roadLabel: "무료 일반도로 · 국도 10호선 경유 (통행료 없음)",
      datesLabel: "3/22 · 3/26",
      tone: "sky",
    },
    {
      id: "katsuyama",
      fromIcon: "🏨",
      fromName: "호텔",
      toIcon: "⛳",
      toName: "카츠야마고쇼CC",
      distanceLabel: "8.8km",
      timeLabel: "약 20분",
      roadLabel: "무료 일반도로",
      datesLabel: "3/23 · 3/26",
      tone: "mint",
    },
    {
      id: "kyoto",
      fromIcon: "🏨",
      fromName: "호텔",
      toIcon: "⛳",
      toName: "교토CC",
      distanceLabel: "10.3km",
      timeLabel: "약 22분",
      roadLabel: "무료 일반도로",
      datesLabel: "3/24",
      tone: "mint",
    },
    {
      id: "suonada",
      fromIcon: "🏨",
      fromName: "호텔",
      toIcon: "⛳",
      toName: "스오나다CC",
      distanceLabel: "약 20km",
      timeLabel: "약 32~35분",
      roadLabel: "무료 일반도로 · 국도 10호선 경유 (통행료 없음)",
      datesLabel: "3/25",
      tone: "mint",
    },
    {
      id: "katsuyama-airport",
      fromIcon: "⛳",
      fromName: "카츠야마고쇼CC",
      toIcon: "✈️",
      toName: "기타큐슈공항",
      distanceLabel: "25.6km",
      timeLabel: "약 40분",
      roadLabel:
        "무료 일반도로 · 국도 201호선 → 県道254호선 → 県道245호선 경유 (통행료 없음)",
      datesLabel: "3/26 반납",
      tone: "sky",
    },
  ],
  golfCourses: YUKUHASHI_GOLF_MAPS,
  source:
    "위치 좌표는 Google Maps 지도 좌표, 거리·소요시간은 Google Maps 자동차 경로(2026-12-05 조회)의 무료 일반도로(통행료 회피) 기준 추정치입니다. 지도 위 선도 고속도로·시이다도로를 빼고 국도·현도만 따라 그렸습니다. 교통 상황에 따라 5~10분 더 걸릴 수 있고, 길 안내는 폰 구글맵 내비게이션으로 하시면 됩니다 (차량 내비 MAP코드는 보조).",
};
