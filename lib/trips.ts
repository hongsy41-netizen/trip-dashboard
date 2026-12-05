import { YUKUHASHI_LOCATION_MAP, type TripLocationMap } from "@/lib/yukuhashi-map";

export type TripStatus = "upcoming" | "active" | "completed";

/** business = 출장, leisure = 여행 */
export type TripKind = "business" | "leisure";

export type TripPhase = "upcoming" | "active" | "completed";

export type WeatherIconKind = "sun" | "cloud-sun" | "cloud" | "rain" | "haze";

export type WeatherDay = {
  date: string;
  label: string;
  condition: string;
  icon: WeatherIconKind;
  high: number;
  low: number;
  precip: number;
  wind: string;
  note?: string;
  /** 예보가 아니라 평년값일 때 "강수 x%" 대신 표시할 문구 */
  precipLabel?: string;
};

export type PlaceRole = "hotel" | "partner" | "airport" | "station" | "rental" | "sight" | "food";

export type Place = {
  role: PlaceRole;
  name: string;
  nameLocal?: string;
  address?: string;
  addressLocal?: string;
  phone?: string;
  distance?: string;
  note?: string;
  mapQuery?: string;
};

export type FlightDirection = "outbound" | "return";

export type Flight = {
  direction: FlightDirection;
  airline: string;
  airlineCode: string;
  flightNo: string;
  date: string;
  fromCode: string;
  fromName: string;
  fromTime: string;
  toCode: string;
  toName: string;
  toTime: string;
  duration: string;
  direct: boolean;
  note?: string;
};

export type TimelineKind =
  | "travel"
  | "drive"
  | "checkin"
  | "tour"
  | "meeting"
  | "meal"
  | "rest"
  | "buffer";

export type TimelineItem = {
  time: string;
  title: string;
  detail?: string;
  place?: string;
  kind: TimelineKind;
};

export type TimelineDay = {
  date: string;
  label: string;
  draft?: boolean;
  /** 그날 꼭 지켜야 할 순서·주의 (큰 글씨 안내 상자) */
  notice?: { title: string; items: string[] };
  items: TimelineItem[];
};

export type ChecklistCategory =
  | "서류"
  | "운전"
  | "골프"
  | "장비"
  | "건강"
  | "결제"
  | "업무";

export type ChecklistItem = {
  id: string;
  label: string;
  detail?: string;
  category: ChecklistCategory;
};

export type NoteGroup = {
  title: string;
  icon: string;
  items: string[];
};

export type TripLink = {
  label: string;
  href: string;
  note?: string;
};

export type RunLeg = {
  km: number;
  title: string;
  detail?: string;
};

export type RunCourse = {
  id: string;
  label: string;
  name: string;
  nameLocal?: string;
  color: string;
  distance: string;
  access: string;
  note: string;
  closed: boolean;
  route: [number, number][];
  legs: RunLeg[];
  /** 0~10km 를 0.1km 간격으로 표본한 추정 고도(m) */
  elevation: number[];
  elevationGain: number;
  elevationMin: number;
  elevationMax: number;
};

export type RunningPlan = {
  hotel: { name: string; coords: [number, number] };
  sunrise: string;
  summary: string;
  tips: string[];
  courses: RunCourse[];
};

export type FoodArea = "hotel" | "wanda" | "software" | "downtown";

export type FoodMenu = {
  ko: string;
  local?: string;
};

export type FoodSpot = {
  id: string;
  no: number;
  name: string;
  nameLocal: string;
  cuisine: string;
  area: FoodArea;
  areaLabel: string;
  addressLocal?: string;
  /** WGS-84 [lat, lon] — Esri/OSM 타일 기준으로 변환한 좌표 */
  coords: [number, number];
  walkMin: number | null;
  driveMin: number | null;
  distanceLabel: string;
  price: string;
  rating?: string;
  hours?: string;
  menus: FoodMenu[];
  tags: string[];
  note: string;
  mapQuery: string;
  /** 좌표·영업 정보가 추정치인 경우 true */
  approx?: boolean;
};

export type FoodGuide = {
  hotel: { name: string; coords: [number, number] };
  summary: string;
  tips: string[];
  source: string;
  spots: FoodSpot[];
};

export type LodgingInfo = {
  name: string;
  /** 좁은 카드에 쓰는 짧은 이름 */
  shortName?: string;
  nameLocal?: string;
  bookingRef?: string;
  addressLocal: string;
  addressEn?: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  rooms: string;
  roomDetail: string;
  breakfast: string;
  cancellation: string;
  payment: string;
  localTax: string;
  parking?: string;
  access?: string;
  mapQuery?: string;
  /** 폰 구글맵 내비게이션 바로 시작 버튼 */
  nav?: { url: string; label: string; note: string };
  notes?: string[];
};

export type RentalGuideStep = {
  no: string;
  /** 이 단계를 하는 때 — "공항 도착 직후" 같은 짧은 표기 */
  when?: string;
  title: string;
  detail: string;
  points?: string[];
  /** 카운터에서 그대로 보여 줄 일본어 한마디 */
  phrase?: { jp: string; ko: string };
  /** 단계에서 가장 중요한 숫자·문구를 크게 */
  emphasis?: { label: string; value: string };
};

export type RentalGuide = {
  title: string;
  intro: string;
  steps: RentalGuideStep[];
  cautions: string[];
  checkin?: {
    title: string;
    note: string;
    points: string[];
    url: string;
    urlLabel: string;
  };
  source?: string;
};

export type RentalCar = {
  company: string;
  bookingRef?: string;
  carClass: string;
  /** 좁은 카드에 쓰는 짧은 차종명 */
  shortName?: string;
  transmission?: string;
  seats?: string;
  luggageNote?: string;
  pickup: string;
  dropoff: string;
  branch: {
    name: string;
    nameLocal?: string;
    hours: string;
    phone: string;
    address: string;
    access: string;
    mapQuery?: string;
  };
  extras: { label: string; detail?: string }[];
  insurance: { name: string; coverage: string[]; caution: string };
  payment: {
    prepaid: string;
    onsite: string;
    total: string;
    deposit?: string;
  };
  cancellation: string;
  documents: { icon: string; label: string; detail: string }[];
  guide?: RentalGuide;
};

export type GolfRoundStatus = "confirmed" | "pending";

export type GolfRound = {
  date: string;
  course: string;
  courseLocal?: string;
  addressLocal?: string;
  phone?: string;
  /** 티오프 시간. 미정이면 "오전"처럼 표기 */
  teeTime: string;
  start?: "OUT" | "IN";
  plan: string;
  planLocal?: string;
  pricePerPerson: string;
  priceTotal?: string;
  payment: string;
  bookingRef?: string;
  drive?: string;
  cancellation: string;
  notes?: string[];
  mapQuery?: string;
  status?: GolfRoundStatus;
};

export type GolfGuide = {
  title: string;
  intro: string;
  steps: { no: string; title: string; detail: string }[];
  cautions: string[];
};

export type JapanesePhrase = {
  jp: string;
  ko: string;
  when: string;
};

export type GolfPlan = {
  summary: string;
  tip: string;
  source: string;
  rounds: GolfRound[];
  guide?: GolfGuide;
  phrases?: JapanesePhrase[];
  morningTips?: { title: string; items: string[] };
};

export type WalkingRestaurant = {
  id: string;
  name: string;
  nameLocal: string;
  cuisine: string;
  walkLabel: string;
  rating?: string;
  reviews?: string;
  hours?: string;
  closed?: string;
  openDuringStay?: string;
  badges?: string[];
  note: string;
  addressLocal: string;
  mapsUrl: string;
};

export type WalkingFoodGuide = {
  title: string;
  summary: string;
  tips: string[];
  source: string;
  spots: WalkingRestaurant[];
};

export type AtmLocation = {
  id: string;
  name: string;
  nameLocal?: string;
  address: string;
  hours: string;
  access: string;
  note: string;
  mapsUrl: string;
  /** 세븐은행 공식 점포 안내 페이지 */
  officialUrl?: string;
  /** 설치된 세븐은행 ATM 수 — 공식 안내 기준 */
  atmCount?: string;
  /** 도착 직후 첫 인출처럼 가장 먼저 쓸 곳 */
  primary?: boolean;
};

export type AtmGuide = {
  title: string;
  summary: string;
  rule: { title: string; detail: string };
  recommended: { title: string; points: string[] };
  avoid: { title: string; points: string[] };
  cashPlan: {
    title: string;
    intro: string;
    options: {
      id: string;
      label: string;
      headline: string;
      perPerson: string;
      groupTotal: string;
      assumption: string;
      items: string[];
      emphasis?: boolean;
    }[];
    tip: string;
    cardNote: string;
    carNote: string;
  };
  toss: {
    title: string;
    limit: string;
    points: string[];
    setupTitle: string;
    setup: { no: string; title: string; detail: string }[];
  };
  screen: {
    title: string;
    intro: string;
    steps: { no: string; title: string; detail: string }[];
    warning: string;
  };
  locationsTitle: string;
  locations: AtmLocation[];
  source: string;
};

export type CostLine = {
  label: string;
  amount: string;
  note?: string;
};

export type CostSummary = {
  prepaid: CostLine[];
  onsite: CostLine[];
  prepaidTotal: string;
  /** 사전 결제 1인당 금액 (선택) */
  prepaidPerPerson?: string;
  /** 사전 결제 소계 아래 보충 설명 (선택) */
  prepaidNote?: string;
  onsiteTotal: string;
  grandTotal: string;
  perPerson: string;
  excluded: string[];
  source: string;
  /** 현장 결제 카드 가능 여부 등 보충 설명 */
  onsiteNote?: string;
};

export type Trip = {
  slug: string;
  kind?: TripKind;
  destinationKo: string;
  destinationLocal: string;
  city: string;
  country: string;
  startDate: string;
  endDate?: string;
  status: TripStatus;
  purpose: string;
  partnerName: string;
  summary: string;
  weather: {
    /** 기본 "현지 날씨" — 평년값이면 "현지 기후" 등으로 바꿔 씁니다 */
    title?: string;
    headline: string;
    source: string;
    days: WeatherDay[];
    alerts: string[];
  };
  flights: Flight[];
  places: Place[];
  timeline: TimelineDay[];
  checklist: ChecklistItem[];
  notes: NoteGroup[];
  links: TripLink[];
  lodging?: LodgingInfo;
  car?: RentalCar;
  costs?: CostSummary;
  running?: RunningPlan;
  food?: FoodGuide;
  golf?: GolfPlan;
  walkingFood?: WalkingFoodGuide;
  atm?: AtmGuide;
  /** 여행 전체 위치 지도 (공항·숙소·골프장) */
  locations?: TripLocationMap;
};

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export function formatKoreanDate(iso: string): string {
  // 빌드 서버 타임존(UTC 등)에 상관없이 한국 날짜 그대로 표기한다.
  // (new Date(`${iso}T00:00:00+09:00`)에 getMonth()/getDate()를 쓰면 UTC 빌드에서 하루 밀린다)
  const [y, m, d] = iso.split("-").map(Number);
  const weekday = WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${m}월 ${d}일 (${weekday})`;
}

export function formatRange(start: string, end?: string): string {
  if (!end) return `${formatKoreanDate(start)} ~ 귀국일 미정`;
  return `${formatKoreanDate(start)} ~ ${formatKoreanDate(end)}`;
}

export function tripKindLabel(trip: Trip): string {
  return trip.kind === "leisure" ? "여행" : "출장";
}

function kstTodayIso(): string {
  const now = new Date(Date.now() + 9 * 3_600_000);
  return now.toISOString().slice(0, 10);
}

/** 날짜 기준 진행 상태 — status 값이 지나도 목록 배지가 실제와 맞도록 */
export function tripPhase(trip: Trip, today = kstTodayIso()): TripPhase {
  if (trip.endDate && today > trip.endDate) return "completed";
  if (today < trip.startDate) return "upcoming";
  return "active";
}

export function nightsBetween(start: string, end?: string): number {
  if (!end) return 0;
  const ms =
    new Date(`${end}T00:00:00+09:00`).getTime() -
    new Date(`${start}T00:00:00+09:00`).getTime();
  return Math.round(ms / 86_400_000);
}

/**
 * 공개 저장소용 데이터입니다.
 * 여권번호·전화번호·계좌·자택 주소 등 개인 식별 정보는 넣지 않습니다.
 * 고객사(방문처)는 상호 비공개 원칙에 따라 "고객사 A"로 표기합니다.
 * 호텔·항공편명은 사용자가 직접 공개를 요청한 범위에서만 표기합니다.
 */
export const trips: Trip[] = [
  {
    slug: "wuxi-2026-11",
    destinationKo: "우시",
    destinationLocal: "无锡",
    city: "Wuxi",
    country: "중국",
    startDate: "2026-11-29",
    endDate: "2026-12-02",
    status: "upcoming",
    purpose: "고객사 R&D센터 방문 · 협업 미팅",
    partnerName: "고객사 A",
    summary:
      "11/29 12:40 숴팡공항 도착 후 신우구 풀만 우시 뉴 레이크에 체크인합니다. 11/30~12/01 고객사 R&D센터(차 5~10분)에서 미팅, 12/02 07:40편으로 귀국합니다. 출국일 낮 16℃·귀국일 새벽 14℃로 크게 춥지 않지만, 12/02는 이슬비 40% 예보라 전날 밤 귀국 준비를 마쳐 두는 편이 좋습니다.",
    weather: {
      headline: "11/29(일) 맑음 · 6℃ / 16℃ · 강수 0%",
      source:
        "Apple Weather 예보(2026-11-28 10:26 조회, 우시 신우구 기준). 예보는 수시로 바뀔 수 있습니다. 자료: developer.apple.com/weatherkit/data-source-attribution",
      days: [
        {
          date: "2026-11-29",
          label: "11/29 (일)",
          condition: "맑음",
          icon: "sun",
          high: 16,
          low: 6,
          precip: 0,
          wind: "북서 13km/h",
          note: "도착 12:40 · 낮 16℃",
        },
        {
          date: "2026-11-30",
          label: "11/30 (월)",
          condition: "맑음",
          icon: "sun",
          high: 21,
          low: 8,
          precip: 0,
          wind: "북동 8km/h",
          note: "낮 21℃까지 회복",
        },
        {
          date: "2026-12-01",
          label: "12/01 (화)",
          condition: "맑음",
          icon: "sun",
          high: 22,
          low: 10,
          precip: 0,
          wind: "약함 4km/h",
          note: "가장 따뜻한 날",
        },
        {
          date: "2026-12-02",
          label: "12/02 (수)",
          condition: "이슬비",
          icon: "rain",
          high: 22,
          low: 14,
          precip: 40,
          wind: "약함 7km/h",
          note: "새벽 14℃ · 귀국길 이슬비",
        },
      ],
      alerts: [
        "출국일 11/29 맑음 6~16℃ — 아침은 쌀쌀하고 낮에는 16℃라 겉옷은 벗을 수 있게 레이어드",
        "11/30~12/01 낮 21~22℃, 아침·밤 8~10℃ — 일교차 10℃ 이상",
        "귀국일 12/02 이슬비 40% · 새벽 14℃ — 우산보다 방수 겉옷, 이동은 택시 위주",
        "12/02 일출 06:40 — 05:55 숙소 출발 시 아직 어두움",
        "연무·미세먼지 가능성 — 민감하면 마스크 1~2장 챙기기",
      ],
    },
    flights: [
      {
        direction: "outbound",
        airline: "중국동방항공",
        airlineCode: "MU",
        flightNo: "MU2990",
        date: "2026-11-29",
        fromCode: "ICN",
        fromName: "인천국제공항",
        fromTime: "11:50",
        toCode: "WUX",
        toName: "쑤난 숴팡 국제공항",
        toTime: "12:40",
        duration: "1시간 50분",
        direct: true,
        note: "11:50(KST) 출발 → 12:40(CST) 도착 = 13:40 KST. 시차 -1시간, 직항. 출발 2시간 전(09:50) 공항 도착 권장",
      },
      {
        direction: "return",
        airline: "중국동방항공",
        airlineCode: "MU",
        flightNo: "MU2989",
        date: "2026-12-02",
        fromCode: "WUX",
        fromName: "쑤난 숴팡 국제공항",
        fromTime: "07:40",
        toCode: "ICN",
        toName: "인천국제공항",
        toTime: "10:45",
        duration: "2시간 5분",
        direct: true,
        note: "07:40(CST) = 08:40 KST 출발 → 10:45 KST 도착. 공항 06:10 도착 목표라 숙소는 05:55 출발",
      },
    ],
    places: [
      {
        role: "hotel",
        name: "풀만 우시 뉴 레이크",
        nameLocal: "无锡新湖铂尔曼大酒店",
        address: "No.30 Hefeng Road, Xinwu District, Wuxi",
        addressLocal: "江苏省无锡市新吴区和风路30号",
        distance: "숴팡공항 8.4km / 차 15분",
        note: "체크인 14:00 · 체크아웃 12:00 (12/02은 익스프레스 체크아웃) · 3층에 Le Chinois·Duleli 레스토랑",
        mapQuery: "Pullman Wuxi New Lake",
      },
      {
        role: "partner",
        name: "고객사 A · 우시 R&D센터",
        addressLocal: "无锡市新吴区 R&D 단지",
        distance: "숙소에서 2~3km / 차 5~10분",
        note: "차로 5~10분 거리 · 정문 방문객 등록 시 여권 지참",
      },
      {
        role: "airport",
        name: "쑤난 숴팡 국제공항",
        nameLocal: "苏南硕放国际机场 (WUX)",
        distance: "숙소에서 8.4km / 차 15분",
        note: "가는 편 도착지 · 오는 편 출발지. 귀국일은 새벽이라 정체 없음(15분)",
        mapQuery: "Sunan Shuofang International Airport",
      },
      {
        role: "station",
        name: "우시 신구역",
        nameLocal: "无锡新区站",
        distance: "숙소에서 4.5km / 차 5분",
        note: "지하철 3호선 환승 · 상하이/난징 방면 고속철",
        mapQuery: "无锡新区站",
      },
    ],
    timeline: [
      {
        date: "2026-11-29",
        label: "11/29 (일) · 1일차 · 도착",
        draft: true,
        items: [
          {
            time: "09:50",
            title: "인천공항 도착",
            detail: "MU2990 출발 2시간 전. 체크인·보안검색·면세점",
            place: "인천국제공항 (ICN)",
            kind: "travel",
          },
          {
            time: "11:50",
            title: "MU2990 출발",
            detail: "직항 1시간 50분 · 시차 -1시간",
            place: "ICN",
            kind: "travel",
          },
          {
            time: "12:40",
            title: "쑤난 숴팡공항 도착",
            detail: "현지 시각(UTC+8). 입국심사·수하물 수취",
            place: "WUX",
            kind: "travel",
          },
          {
            time: "13:20",
            title: "공항 → 풀만 우시 뉴 레이크",
            detail: "택시·디디 15분. 픽업 있으면 더 빠름",
            place: "숴팡공항 → 숙소",
            kind: "travel",
          },
          {
            time: "13:50",
            title: "호텔 체크인",
            detail: "정식 체크인 14:00 — 일찍 도착하면 짐 보관 후 로비 대기",
            place: "풀만 우시 뉴 레이크",
            kind: "rest",
          },
          {
            time: "15:00",
            title: "자료 준비 · 결제 점검",
            detail: "다음 날 미팅 자료 점검, 알리페이·위챗페이 결제 테스트",
            kind: "rest",
          },
          {
            time: "18:30",
            title: "저녁",
            detail: "도보 10분 광지 교자(匡记饺子) 또는 호텔 3층 Le Chinois",
            place: "호텔 주변",
            kind: "meal",
          },
        ],
      },
      {
        date: "2026-11-30",
        label: "11/30 (월) · 2일차 · 미팅",
        draft: true,
        items: [
          {
            time: "07:00",
            title: "조식",
            detail: "호텔 뷔페 — 미팅 앞당겨 먹기",
            place: "풀만 우시 뉴 레이크",
            kind: "meal",
          },
          {
            time: "08:10",
            title: "숙소 출발",
            detail: "프런트에 택시 예약. 8:30~9:00 정체 구간 회피",
            place: "호텔 로비",
            kind: "travel",
          },
          {
            time: "08:25",
            title: "고객사 R&D센터 도착",
            detail: "정문 방문객 등록 — 여권 지참",
            place: "R&D 단지",
            kind: "travel",
          },
          {
            time: "09:00",
            title: "미팅 세션 1",
            detail: "협업 범위·일정 확인",
            kind: "meeting",
          },
          {
            time: "12:00",
            title: "점심",
            detail: "상대측 안내 또는 인근 식당(Linghu Grant Restaurant 등)",
            kind: "meal",
          },
          {
            time: "13:30",
            title: "미팅 세션 2",
            detail: "기술/양산 이슈 논의",
            kind: "meeting",
          },
          {
            time: "17:00",
            title: "숙소 복귀",
            kind: "travel",
          },
          {
            time: "18:30",
            title: "저녁 (접대·식사)",
            detail: "호텔 3층 Le Chinois·Duleli — 프라이빗룸 23실",
            place: "풀만 우시 뉴 레이크 3F",
            kind: "meal",
          },
        ],
      },
      {
        date: "2026-12-01",
        label: "12/01 (화) · 3일차 · 미팅 · 정리",
        draft: true,
        items: [
          {
            time: "09:00",
            title: "미팅 세션 3",
            detail: "잔여 이슈 마무리, 후속 액션 합의",
            place: "R&D 단지",
            kind: "meeting",
          },
          {
            time: "12:00",
            title: "점심",
            kind: "meal",
          },
          {
            time: "14:00",
            title: "자료 정리 · 후속 커뮤니케이션",
            detail: "회의록 정리, 담당자 위챗 채널 확보",
            kind: "buffer",
          },
          {
            time: "16:30",
            title: "숙소 복귀 · 짐 정리",
            detail: "다음 날 05:45 체크아웃 대비 — 익스프레스 체크아웃 요청",
            place: "풀만 우시 뉴 레이크",
            kind: "rest",
          },
          {
            time: "18:00",
            title: "저녁",
            detail: "시내 희성원(熙盛源) 샤오룽바오 — 택시 20분, 또는 호텔 주변 훠궈",
            kind: "meal",
          },
        ],
      },
      {
        date: "2026-12-02",
        label: "12/02 (수) · 4일차 · 귀국",
        draft: true,
        items: [
          {
            time: "05:20",
            title: "기상",
            detail: "새벽 14℃ · 이슬비 40% — 방수 겉옷 준비",
            kind: "rest",
          },
          {
            time: "05:45",
            title: "익스프레스 체크아웃",
            detail: "전날 밤 프런트에 사전 요청 필수",
            place: "풀만 우시 뉴 레이크",
            kind: "buffer",
          },
          {
            time: "05:55",
            title: "숙소 출발",
            detail: "새벽이라 정체 없음 · 공항까지 15분",
            kind: "travel",
          },
          {
            time: "06:10",
            title: "쑤난 숴팡공항 도착",
            detail: "체크인·보안검색. 출발 90분 전",
            place: "WUX",
            kind: "travel",
          },
          {
            time: "07:40",
            title: "MU2989 출발",
            detail: "직항 2시간 5분",
            place: "WUX",
            kind: "travel",
          },
          {
            time: "10:45",
            title: "인천공항 도착",
            detail: "한국 시각(UTC+9)",
            place: "ICN",
            kind: "travel",
          },
        ],
      },
    ],
    checklist: [
      {
        id: "passport",
        label: "여권",
        detail: "잔여 유효기간 6개월 이상 확인",
        category: "서류",
      },
      {
        id: "visa",
        label: "무비자 30일 요건 확인",
        detail: "한국 일반여권 30일 무비자(2026-12-31까지) · 방문 목적·체류일수 확인",
        category: "서류",
      },
      {
        id: "arrival-card",
        label: "온라인 입국카드 작성",
        detail: "s.nia.gov.cn 에서 무료 작성 후 QR 캡처 — 결제를 요구하는 사이트는 사칭",
        category: "서류",
      },
      {
        id: "ticket",
        label: "항공권 · 호텔 예약서 오프라인 저장",
        detail: "MU2990/MU2989 e-티켓과 풀만 예약 확인서를 캡처·PDF로 폰에 저장",
        category: "서류",
      },
      {
        id: "invitation",
        label: "초청장 · 방문 확인서",
        detail: "고객사 발급분 출력 또는 모바일 저장",
        category: "서류",
      },
      {
        id: "bizcard",
        label: "명함",
        detail: "영문/중문 병기면 유리",
        category: "서류",
      },
      {
        id: "laptop",
        label: "노트북 + 충전기",
        category: "장비",
      },
      {
        id: "adapter",
        label: "220V 변환 어댑터",
        detail: "중국은 A/C/I형 콘센트",
        category: "장비",
      },
      {
        id: "powerbank",
        label: "보조배터리",
        detail: "기내 반입 100Wh 이하, 위탁 불가",
        category: "장비",
      },
      {
        id: "toiletries",
        label: "칫솔 · 면도기",
        detail: "중국 호텔은 1회용품 제공이 제한적 — 개인용 챙기기",
        category: "장비",
      },
      {
        id: "lipbalm",
        label: "립밤 · 핸드크림",
        detail: "실내 난방으로 건조",
        category: "건강",
      },
      {
        id: "mask",
        label: "KF94 / N95 마스크",
        detail: "연무·미세먼지 대비 1~2장",
        category: "건강",
      },
      {
        id: "medicine",
        label: "상비약",
        detail: "소화제 · 진통제 · 밴드",
        category: "건강",
      },
      {
        id: "alipay",
        label: "알리페이 · 위챗페이 카드 등록 + 여권 인증",
        detail: "한국에서 미리 완료 · 현금 사용처가 거의 없음 · 200위안 초과 시 수수료",
        category: "업무",
      },
      {
        id: "esim",
        label: "로밍 또는 우회 eSIM",
        detail: "구글·카카오톡 차단 — 출국 전 설치·테스트",
        category: "업무",
      },
      {
        id: "apps",
        label: "고덕지도 · 디디 · 번역 앱",
        detail: "Amap(고덕지도), DiDi 택시, 번역 앱 중국어 오프라인 팩 다운로드",
        category: "업무",
      },
      {
        id: "wechat",
        label: "위챗(WeChat) 설치 · 가입",
        detail: "현지 연락은 위챗이 기본",
        category: "업무",
      },
      {
        id: "deck",
        label: "미팅 자료",
        detail: "USB + 클라우드 백업 이중화",
        category: "업무",
      },
      {
        id: "early-checkout",
        label: "익스프레스 체크아웃 요청",
        detail: "12/02 05:45 체크아웃 — 전날 밤 프런트에 요청",
        category: "업무",
      },
    ],
    notes: [
      {
        title: "항공",
        icon: "✈️",
        items: [
          "가는 편 MU2990 ICN 11:50 → WUX 12:40 (현지 UTC+8, 시차 -1시간, 직항 1시간 50분)",
          "오는 편 MU2989 WUX 07:40 → ICN 10:45 (KST, 직항 2시간 5분)",
          "귀국일 05:45 체크아웃 — 전날 밤 익스프레스 체크아웃 + 택시 예약",
          "무료 위탁 수하물 허용량은 운임 등급별로 다름 — 예약 확인 필요",
          "12/02 새벽 기온 약 14℃ · 이슬비 40% — 겉옷은 방수 되는 것으로",
        ],
      },
      {
        title: "입국 · 서류",
        icon: "🛂",
        items: [
          "한국 일반여권 30일 무비자(2026-12-31까지) — 여권 유효기간 6개월 이상",
          "온라인 입국카드는 s.nia.gov.cn 에서 무료, 출발 전 QR 캡처(결제 요구 사이트는 사칭)",
          "호텔 투숙 시 숙박 신고는 호텔이 대신 처리 — 체크인 때 여권 제시",
          "항공권·호텔 예약서는 오프라인에서도 열리게 저장",
        ],
      },
      {
        title: "결제 · 통신",
        icon: "💳",
        items: [
          "알리페이/위챗페이에 한국 카드 연동 + 여권 실명인증을 출국 전에 완료",
          "현금 사용처가 거의 없음 — 비상용 200~300위안만",
          "구글·카카오톡·인스타그램 차단 — 우회 eSIM 또는 로밍, VPN은 미리 테스트",
          "호텔 와이파이는 속도 편차 있음 — 중요 통화는 로밍 사용",
        ],
      },
      {
        title: "이동",
        icon: "🚕",
        items: [
          "아침 8:30~9:00는 R&D 단지 출근 정체 구간 — 8:10 출발 권장",
          "디디(DiDi) 앱 또는 호텔 프런트 호출 — 숙소→고객사 기본요금 수준(약 10~15위안)",
          "지하철 3호선 우시신구역은 숙소에서 4.5km — 도보 이용 불가",
          "공항↔호텔은 차 15분, 시내(희성원 등)는 택시 20분",
        ],
      },
      {
        title: "맛집",
        icon: "🍜",
        items: [
          "호텔 3층 Le Chinois·Duleli — 장쑤·광둥 요리, 프라이빗룸 23실 · 접대·첫날 저녁",
          "완다플라자(震泽路33号) 4층 — 샤오차이위안·따위 훠궈·쿠이리, 도보 9~10분",
          "도보 10분 안 — 광지 교자(匡记饺子, 만두)·Master Xiong Lobster(롱샤·꼬치)",
          "차 3분 — 류양허 찜요리(浏阳河蒸菜, 소프트웨어파크)·Linghu Grant(점심 미팅)",
          "시내 희성원(熙盛源, 健康路84号) — 샤오룽바오·완탕 노포, 09:00~22:00, 택시 25분",
          "지도·대표 메뉴·1인 가격은 위 '호텔 근처 맛집 10곳' 섹션 참고",
          "신후로·신후난제 일대에 마라 훠궈·양갈비 전골 밀집 — 차로 5분",
          "웨이팅 긴 곳은 大众点评 앱 排号(원격 줄서기)를 걸고 이동",
          "결제는 알리페이·위챗페이 — 현금 사용처가 거의 없음",
        ],
      },
      {
        title: "미팅",
        icon: "🤝",
        items: [
          "명함은 양손으로 주고받기",
          "첫 만남은 가벼운 악수 — 포옹·어깨 터치는 지양",
          "선물은 4자(4=死 연상) 피하고 실용품으로",
          "통역 필요 여부는 사전에 확인",
        ],
      },
      {
        title: "현지",
        icon: "🏙️",
        items: [
          "우시 대표 음식: 탕바오(汤包), 완탕, 백어(白鱼) — 회식에 나올 수 있음",
          "수돗물 음용 금지 — 생수 이용",
          "11/29 일몰 16:55, 12/02 일출 06:40 — 새벽 이동 시 아직 어두움",
          "숙소는 신우구 생활권 — 방문처·공항 모두 차 15분 이내",
        ],
      },
    ],
    links: [
      {
        label: "온라인 입국카드 (국가이민관리국)",
        href: "https://s.nia.gov.cn/ArrivalCardFillingPC/",
        note: "무료 · 출발 전 QR 캡처",
      },
      {
        label: "고덕지도 (Amap)",
        href: "https://www.amap.com",
        note: "중국 현지 지도·길찾기",
      },
      {
        label: "알리페이",
        href: "https://www.alipay.com",
        note: "카드 등록·여권 인증",
      },
      {
        label: "풀만 우시 뉴 레이크 지도",
        href: "https://www.google.com/maps/search/?api=1&query=Pullman%20Wuxi%20New%20Lake",
        note: "숙소 위치 · 주변 맛집",
      },
      {
        label: "쑤난 숴팡공항",
        href: "https://www.wuxiairport.com",
        note: "공항 공식 안내",
      },
      {
        label: "중국동방항공",
        href: "https://www.ceair.com",
        note: "예약 확인·좌석 지정",
      },
      {
        label: "우시시 정부",
        href: "http://www.wuxi.gov.cn",
        note: "현지 행정·생활 정보",
      },
    ],
    running: {
      hotel: { name: "풀만 우시 뉴 레이크", coords: [31.4905, 120.3635] },
      sunrise: "출장 기간 일출 06:37~06:40 · 새벽 6~8℃",
      summary:
        "다섯 코스 모두 풀만 우시 뉴 레이크 문 앞에서 출발해 호텔로 돌아오는 왕복·순환 코스입니다. 호텔 앞 2.1km 루프를 5바퀴 도는 근거리 코스부터, 和风路를 그대로 따라 타이후 수변까지 발로 이어 달리는 10km 안팎 코스까지 — 모두 평지 위주이고 새벽에 인적이 적습니다.",
      tips: [
        "새벽 05:30~06:30은 6~8℃ — 장갑·압은 바람막이, 일출 전이라 밝은 색이나 반사 조끼 권장",
        "호텔 피트니스(트레드밀)와 7층 실내 25m 수영장 — 비 오는 날 대체 운동",
        "귀국일 12/02은 07:40 비행기 — 10km는 11/30·12/01 아침에",
        "모든 코스가 호텔 문 앞 출발·도착 — ②~④는 호텔에서 4~5km를 이어 달려 공원에 들어가는 왕복형이라, 컨디션에 따라 3~4km 지점에서 돌아서도 됩니다",
        "12/02은 이슬비 40% — 트랙이 젖어 있으면 ①·⑤나 트레드밀",
        "지도 경로는 OSM 보행 라우팅 기준 — 현장 표지와 고덕지도로 한 번 더 확인",
      ],
      courses: [
        {
          id: "eco-park",
          label: "①",
          name: "신우구 생태공원 · 커옌루 수변",
          nameLocal: "新吴区生态公园",
          color: "#0f9d6b",
          distance: "루프 2.1km × 5바퀴 = 10.3km",
          access: "호텔 문 앞 0m (和风路)",
          note: "호텔 앞 和风路에서 净慧东道·科研北路·净慧西道를 잇는 2.1km 보도 루프를 5바퀴. 차량 통행이 적은 보도 위주라 새벽 러닝에 가장 안전하고, 비가 와도 발이 젖는 구간이 적습니다.",
          closed: true,
          legs: [
            {
              km: 0.0,
              title: "풀만 호텔 앞 和风路 출발",
              detail: "정문 앞 — 1층 로비에서 스트레칭",
            },
            {
              km: 0.1,
              title: "净慧东道 진입",
              detail: "和风路에서 좌회전해 북서 방향 보도",
            },
            {
              km: 0.6,
              title: "净慧东道 북서 구간",
              detail: "科研北路 방향",
            },
            {
              km: 1.0,
              title: "科研北路 진입",
              detail: "남서진 · 보도 폭 넓음",
            },
            {
              km: 1.3,
              title: "科研北路 서측",
              detail: "净慧西道 방향",
            },
            {
              km: 1.5,
              title: "净慧西道 남하",
            },
            {
              km: 1.7,
              title: "和风路 합류",
              detail: "호텔 방향으로 동진",
            },
            {
              km: 2.1,
              title: "1바퀴 완료 → 5바퀴",
              detail: "10.3km · 풀만 호텔 도착",
            },
          ],
          elevation: [
            6, 6, 5.8, 5.2, 4.6, 4.5, 4.6, 4.4, 4.1, 4,
            4, 4, 3.7, 3.4, 3.1, 3, 2.7, 2.5, 2.7, 3.4,
            3.9, 4, 4, 4, 4, 4, 4, 4, 4.1, 4.6,
            5.4, 5.9, 6, 5.7, 5.4, 5.1, 5, 5, 5, 5,
            5, 5, 4.7, 4.4, 4.1, 4, 4.1, 4.4, 4.7, 5,
            5.4, 5.7, 6, 6, 6, 5.7, 5.4, 5.1, 5, 4.8,
            4.7, 4.8, 5, 5, 5, 5, 5, 5, 5, 4.7,
            4.4, 4.1, 4, 4, 4, 4, 4, 4, 4, 4,
            4, 4, 4, 4, 4, 4, 4.1, 4.4, 4.7, 5,
            4.9, 4.4, 3.6, 3.1, 3.3, 4.3, 5.8, 6.8, 7, 6.7,
            6.4,
          ],
          elevationGain: 11,
          elevationMin: 2.5,
          elevationMax: 7,
          route: [
            [31.490512, 120.363496], [31.490704, 120.364221], [31.490725, 120.3643],
            [31.490818, 120.364404], [31.490879, 120.36435], [31.491176, 120.36403],
            [31.491648, 120.36359], [31.492439, 120.362799], [31.492677, 120.362567],
            [31.493113, 120.362093], [31.49411, 120.361085], [31.494129, 120.361072],
            [31.494148, 120.361059], [31.494087, 120.360936], [31.494074, 120.360911],
            [31.493526, 120.359743], [31.493506, 120.359702], [31.49306, 120.35867],
            [31.492578, 120.35757], [31.492563, 120.357528], [31.492371, 120.357025],
            [31.492067, 120.356108], [31.491977, 120.356154], [31.491835, 120.356225],
            [31.490475, 120.356898], [31.490467, 120.356902], [31.490311, 120.356975],
            [31.488907, 120.357666], [31.489433, 120.359433], [31.489447, 120.359486],
            [31.489646, 120.360254], [31.489783, 120.360798], [31.489824, 120.360954],
            [31.490124, 120.362125], [31.490198, 120.362412], [31.490212, 120.362464],
            [31.490479, 120.363373], [31.490512, 120.363496],
          ],
        },
        {
          id: "gonghuwan",
          label: "②",
          name: "공후완 습지공원 · 레인보우 트랙",
          nameLocal: "贡湖湾湿地公园",
          color: "#0b7fc4",
          distance: "호텔 왕복 10.1km",
          access: "호텔 문 앞 출발 · 서남쪽 4.5km",
          note: "호텔에서 서남쪽 보도로 4.5km 달려 공후완 습지공원 북동 입구(渔市桥)로 들어가, 타이후 수변 步道를 0.6km 달렸다 돌아오는 왕복 코스. 복귀는 华谊路·和风路로 조금 다른 길을 씁니다. 레인보우 트랙 본구간은 수변 步道에서 서쪽으로 1.2km 더 — 11~12km를 달릴 수 있는 날은 이어서.",
          closed: true,
          legs: [
            {
              km: 0.0,
              title: "풀만 호텔 앞 和风路 출발",
              detail: "정문 앞 보도",
            },
            {
              km: 0.4,
              title: "广场东路 남하",
              detail: "震泽路 방향",
            },
            {
              km: 1.6,
              title: "震泽路 서진",
              detail: "1.2km 직선 보도",
            },
            {
              km: 2.7,
              title: "华谊路 남서진",
              detail: "具区路(G635) 방향",
            },
            {
              km: 3.5,
              title: "具区路 횡단",
              detail: "차량 많은 구간 — 신호 확인",
            },
            {
              km: 4.1,
              title: "军民路 진입",
              detail: "渔市桥 방향",
            },
            {
              km: 4.5,
              title: "공후완 습지공원 입구",
              detail: "渔市桥 건너 북동 입구 도착",
            },
            {
              km: 5.1,
              title: "수변 步道 반환점",
              detail: "타이후 조망 — 여기서 되돌아",
            },
            {
              km: 6.6,
              title: "军民路 복귀",
              detail: "온 길로 돌아 나옴",
            },
            {
              km: 8.9,
              title: "华谊路 → 和风路",
              detail: "복귀는 震泽路 대신 华谊路로",
            },
            {
              km: 10.1,
              title: "풀만 호텔 도착",
              detail: "10.1km 완주",
            },
          ],
          elevation: [
            6.3, 6.2, 6, 6.3, 7.3, 7.4, 6.1, 5.1, 5.6, 6.4,
            6.2, 5.5, 5.2, 5.4, 6, 6.5, 7, 7.9, 8.4, 8,
            8.1, 8.3, 7.6, 6.1, 4.9, 4.2, 4.3, 5, 5.3, 5.1,
            5.6, 6.6, 7.2, 6.7, 5.8, 5.4, 5.2, 4.9, 4.7, 4.1,
            3.1, 2.7, 3.3, 4.1, 4.2, 3.9, 3.6, 3.5, 3.3, 3.2,
            3.3, 3.4, 3.4, 3.4, 3.7, 3.9, 3.9, 3.9, 3.8, 3.4,
            3.6, 4.8, 5.8, 5.7, 5.6, 5.7, 5.7, 6.1, 6.8, 6.7,
            5.9, 5.1, 4.8, 4.6, 4.2, 4.1, 4.4, 4.8, 5.8, 7.5,
            8.3, 8, 8.1, 8.4, 7.8, 6.5, 5.5, 5, 4.5, 4,
            3.9, 4.1, 4.5, 4.8, 4.5, 4.1, 4.1, 4.5, 5.3, 6.1,
            6.3,
          ],
          elevationGain: 23,
          elevationMin: 2.7,
          elevationMax: 8.4,
          route: [
            [31.490512, 120.363496], [31.490212, 120.362464], [31.488012, 120.363356],
            [31.485152, 120.351208], [31.47496, 120.35275], [31.474925, 120.352215],
            [31.474576, 120.352328], [31.473867, 120.352355], [31.473831, 120.352333],
            [31.473712, 120.349994], [31.472633, 120.345681], [31.467633, 120.347348],
            [31.467439, 120.346734], [31.466066, 120.34703], [31.465598, 120.34532],
            [31.465143, 120.3439], [31.464406, 120.341867], [31.463422, 120.339726],
            [31.464406, 120.341867], [31.465143, 120.3439], [31.465598, 120.34532],
            [31.466066, 120.34703], [31.467439, 120.346734], [31.467633, 120.347348],
            [31.472633, 120.345681], [31.473712, 120.349994], [31.473831, 120.352333],
            [31.473867, 120.352355], [31.474576, 120.352328], [31.474925, 120.352215],
            [31.47496, 120.35275], [31.484134, 120.351397], [31.48736, 120.350822],
            [31.487564, 120.352438], [31.487834, 120.353706], [31.488861, 120.357526],
            [31.489433, 120.359433], [31.490512, 120.363496],
          ],
        },
        {
          id: "shangxianhe",
          label: "③",
          name: "상셴허 습지공원 · 야광 스마트 트랙",
          nameLocal: "尚贤河湿地公园",
          color: "#7c3aed",
          distance: "호텔 왕복 10.8km",
          access: "호텔 문 앞 출발 · 和风路 직진",
          note: "호텔 앞 和风路를 서쪽으로 5.1km 그대로 직진해 상셴허 습지공원 야광 스마트 트랙에 들어갔다 돌아오는 코스. 복귀는 震泽路·怡园路로 돌아 큰 순환을 이룹니다. 24시간 개방.",
          closed: true,
          legs: [
            {
              km: 0.0,
              title: "풀만 호텔 앞 和风路 출발",
              detail: "정문 앞 보도 — 서쪽으로",
            },
            {
              km: 2.5,
              title: "和风路 직진",
              detail: "震泽路 교차 지점 통과",
            },
            {
              km: 5.1,
              title: "和风路 끝 · 상셴허 진입로",
              detail: "尚贤路 방면",
            },
            {
              km: 5.3,
              title: "상셴허 습지공원 진입",
              detail: "보도·계단으로 공원 안",
            },
            {
              km: 5.6,
              title: "야광 스마트 트랙 반환점",
              detail: "너비 5m 야광 표시 구간 — 여기서 되돌아",
            },
            {
              km: 6.4,
              title: "공원 밖으로 · 震泽路 방면",
              detail: "동쪽 보도로 복귀",
            },
            {
              km: 8.9,
              title: "震泽路 동진",
              detail: "3.3km 직선",
            },
            {
              km: 9.2,
              title: "怡园路 북상",
              detail: "和风路 방향",
            },
            {
              km: 10.8,
              title: "풀만 호텔 도착",
              detail: "10.8km 완주",
            },
          ],
          elevation: [
            5.1, 4.6, 4.3, 4.2, 4.1, 4.1, 4.5, 4.8, 4.5, 4.2,
            4.5, 5.6, 6.7, 7.1, 6.8, 6.4, 6, 5.7, 5.1, 4.6,
            4.5, 4.5, 4.6, 4.8, 4.8, 4.5, 4.2, 4.4, 5, 5.8,
            6.3, 6.2, 5.4, 4.6, 4, 3.8, 4, 4.3, 4.3, 4.1,
            4, 4, 4, 4.1, 4.3, 4.3, 4.1, 3.9, 3.9, 3.9,
            3.9, 4, 4.1, 4.5, 5.2, 5.7, 5.2, 4.3, 4.3, 5,
            5.3, 5, 4.9, 5, 5.1, 5.4, 5.9, 6.8, 7.4, 7.2,
            6.6, 6.7, 7, 7.2, 7.4, 7.5, 6.9, 6.3, 6.8, 7.7,
            8.3, 8.1, 7.2, 6.5, 6.5, 6.6, 6.9, 7.1, 6.7, 5.6,
            4.5, 4.2, 4.5, 4.8, 4.5, 4.1, 4.1, 4.2, 4.3, 4.6,
            5.1,
          ],
          elevationGain: 17,
          elevationMin: 3.8,
          elevationMax: 8.3,
          route: [
            [31.490512, 120.363496], [31.489433, 120.359433], [31.488861, 120.357526],
            [31.487834, 120.353706], [31.487564, 120.352438], [31.48736, 120.350822],
            [31.487252, 120.349329], [31.48719, 120.349322], [31.48686, 120.343899],
            [31.48674, 120.342613], [31.486611, 120.339816], [31.486278, 120.33577],
            [31.486041, 120.333678], [31.485851, 120.332608], [31.485904, 120.332583],
            [31.485423, 120.329685], [31.48507, 120.328123], [31.484204, 120.32489],
            [31.483208, 120.321592], [31.482556, 120.319769], [31.481292, 120.315913],
            [31.480719, 120.31403], [31.480033, 120.311543], [31.479874, 120.311587],
            [31.479687, 120.311824], [31.47922, 120.311984], [31.479289, 120.312348],
            [31.478421, 120.312576], [31.478498, 120.312971], [31.477176, 120.313515],
            [31.477058, 120.313487], [31.476969, 120.313334], [31.476815, 120.313397],
            [31.480189, 120.325617], [31.482363, 120.333853], [31.483035, 120.337441],
            [31.484192, 120.343151], [31.484306, 120.344363], [31.484364, 120.346698],
            [31.487074, 120.34659], [31.48736, 120.350822], [31.487564, 120.352438],
            [31.487834, 120.353706], [31.488861, 120.357526], [31.489433, 120.359433],
            [31.490512, 120.363496],
          ],
        },
        {
          id: "daxigang",
          label: "④",
          name: "따시강 습지공원 · 타이후 수변 컬러 트랙",
          nameLocal: "大溪港湿地公园",
          color: "#b06a12",
          distance: "호텔 왕복 10.3km",
          access: "호텔 문 앞 출발 · 동쪽 4.4km",
          note: "호텔에서 동쪽 净慧东道를 따라 4.4km 달려 따시강 습지공원 수변 步道로 들어가, 타이후를 바라보며 1km 달린 뒤 干城路·慧湖路로 돌아오는 순환형 코스. 해가 뜨는 방향(일출 06:37)을 등지고 달렸다가 돌아오며 맞이합니다.",
          closed: true,
          legs: [
            {
              km: 0.0,
              title: "풀만 호텔 앞 和风路 출발",
              detail: "정문 앞 보도",
            },
            {
              km: 0.1,
              title: "净慧东道 진입",
              detail: "동쪽으로 꺾어 남진",
            },
            {
              km: 2.4,
              title: "干城路 방면 보도",
              detail: "공단 외곽 보도",
            },
            {
              km: 3.5,
              title: "德昇路·慧湖路 일대",
              detail: "보도 따라 남동진",
            },
            {
              km: 4.4,
              title: "따시강 습지공원 입구",
              detail: "수변 步道 시작",
            },
            {
              km: 4.8,
              title: "타이후 수변 步道",
              detail: "호수 조망 구간",
            },
            {
              km: 5.4,
              title: "수변 컬러 트랙 반환점",
              detail: "여기서 되돌아",
            },
            {
              km: 7.6,
              title: "干城路 복귀",
              detail: "공원 북쪽 도로로",
            },
            {
              km: 8.3,
              title: "慧湖路 → 净慧东道",
              detail: "북서진",
            },
            {
              km: 10.3,
              title: "풀만 호텔 도착",
              detail: "10.3km 완주",
            },
          ],
          elevation: [
            5.1, 5.2, 6.3, 7.3, 6.8, 5.8, 5.4, 5, 4.4, 4.1,
            4, 3.8, 3.7, 3.8, 4, 4, 4.1, 4.3, 4.4, 4.3,
            4.1, 4, 4, 4, 4, 4, 4, 4, 3.8, 3.7,
            3.8, 3.9, 3.7, 3.3, 3.1, 3.8, 5.1, 5.7, 5.4, 5,
            4.8, 4.6, 4.5, 4.5, 4.5, 4.5, 4.5, 4.3, 4, 3.6,
            2.7, 1.7, 1.1, 1.3, 2.2, 3.5, 4.3, 4.2, 3.9, 3.6,
            3.5, 3.5, 3.6, 3.8, 4, 4, 4.1, 4.4, 4.7, 4.7,
            4.4, 4.2, 4.4, 4.7, 4.7, 4.6, 4.5, 4.4, 4.4, 4.4,
            4.4, 4.3, 4.2, 3.9, 3.9, 4, 4, 3.8, 3.7, 3.8,
            4, 4.1, 4.4, 5, 5.4, 5.8, 6.8, 7.3, 6.3, 5.2,
            5.1,
          ],
          elevationGain: 14,
          elevationMin: 1.1,
          elevationMax: 7.3,
          route: [
            [31.490512, 120.363496], [31.490725, 120.3643], [31.490818, 120.364404],
            [31.489336, 120.365819], [31.488381, 120.366419], [31.48719, 120.366932],
            [31.485448, 120.367242], [31.48116, 120.366527], [31.480547, 120.366482],
            [31.479749, 120.366579], [31.47974, 120.36647], [31.475395, 120.367344],
            [31.474657, 120.367321], [31.474296, 120.367265], [31.473393, 120.366927],
            [31.472864, 120.366596], [31.472365, 120.366002], [31.472224, 120.365743],
            [31.472053, 120.365293], [31.46917, 120.365438], [31.469274, 120.368357],
            [31.469331, 120.368461], [31.469345, 120.369054], [31.469292, 120.369175],
            [31.469292, 120.371884], [31.469027, 120.373993], [31.467142, 120.373004],
            [31.467012, 120.37302], [31.46699, 120.374101], [31.467047, 120.374832],
            [31.46684, 120.375194], [31.467018, 120.375451], [31.466886, 120.375896],
            [31.466906, 120.376173], [31.46682, 120.376578], [31.4666, 120.376995],
            [31.466479, 120.377884], [31.46587, 120.379823], [31.465668, 120.380035],
            [31.465341, 120.380911], [31.465192, 120.381706], [31.464878, 120.382002],
            [31.464715, 120.382622], [31.464484, 120.382807], [31.464432, 120.383003],
            [31.464503, 120.383041], [31.464517, 120.383102], [31.464462, 120.383278],
            [31.463644, 120.383285], [31.462503, 120.385532], [31.460688, 120.383847],
            [31.462503, 120.385532], [31.464195, 120.386639], [31.466133, 120.383004],
            [31.46699, 120.380856], [31.468472, 120.3753], [31.468861, 120.374742],
            [31.469097, 120.374188], [31.469305, 120.372601], [31.469429, 120.370456],
            [31.471124, 120.370518], [31.472573, 120.370697], [31.472759, 120.36989],
            [31.473683, 120.367228], [31.474339, 120.367408], [31.475388, 120.367494],
            [31.478333, 120.36684], [31.480547, 120.366482], [31.485084, 120.367211],
            [31.485448, 120.367242], [31.486716, 120.367058], [31.487649, 120.366761],
            [31.4888, 120.366192], [31.490072, 120.365161], [31.490818, 120.364404],
            [31.490725, 120.3643], [31.490512, 120.363496],
          ],
        },
        {
          id: "wanhuayuan",
          label: "⑤",
          name: "완화위안 · 전중공원 도심 순환",
          nameLocal: "万花苑 · 震中公园",
          color: "#d92d52",
          distance: "호텔 왕복 + 공원 순환 10.0km",
          access: "호텔 문 앞 출발 · 서남쪽 2.9km",
          note: "호텔에서 震泽路·华谊路로 2.9km 달려 완화위안·전중공원에 들어가 公园路·清源路·育才路·军民路로 공원 일대를 한 바퀴 돌고 华谊路로 돌아오는 코스. 신호등이 적은 보도 위주입니다.",
          closed: true,
          legs: [
            {
              km: 0.0,
              title: "풀만 호텔 앞 和风路 출발",
              detail: "정문 앞 보도",
            },
            {
              km: 0.4,
              title: "广场东路 → 震泽路",
              detail: "남하 후 서진",
            },
            {
              km: 1.6,
              title: "震泽路 서진",
              detail: "1.2km 직선",
            },
            {
              km: 2.6,
              title: "华谊路 · 公园道",
              detail: "공원 진입로",
            },
            {
              km: 2.9,
              title: "완화위안 입구",
              detail: "공원 순환 시작",
            },
            {
              km: 3.4,
              title: "公园路 진입",
              detail: "공원 안 보도",
            },
            {
              km: 4.2,
              title: "公园路 북상",
            },
            {
              km: 5.2,
              title: "清源路 서진",
              detail: "军民路 방면",
            },
            {
              km: 6.0,
              title: "育才路 북상",
            },
            {
              km: 7.0,
              title: "军民路 북상",
            },
            {
              km: 7.8,
              title: "清源路 → 8.0km 华谊路",
            },
            {
              km: 8.7,
              title: "华谊路 북상",
              detail: "1.3km 직선",
            },
            {
              km: 10.0,
              title: "풀만 호텔 도착",
              detail: "10.0km 완주",
            },
          ],
          elevation: [
            6.3, 6.2, 6, 6.3, 7.3, 7.4, 6.1, 5.1, 5.6, 6.4,
            6.2, 5.5, 5.2, 5.4, 6, 6.5, 7, 7.9, 8.4, 8,
            8.1, 8.3, 7.5, 5.8, 4.6, 3.8, 3, 2.8, 3.4, 3.9,
            4, 4, 4, 3.7, 3.4, 3.6, 4.4, 5.3, 5.7, 5.1,
            4.1, 3.8, 4.3, 4.5, 4.2, 4.5, 5.8, 7, 7, 6,
            5.2, 5, 5, 5.1, 5.4, 5.9, 6.7, 7.6, 8, 7.6,
            7.1, 6.8, 6.7, 6.9, 7.2, 7.2, 6.6, 6.2, 6.2, 5.2,
            3.6, 3.5, 4.2, 4.2, 3.9, 3.7, 3.9, 4.5, 5.8, 7.5,
            8.5, 8.7, 8.5, 7.8, 6.7, 5.9, 5.4, 5, 4.5, 4,
            3.9, 4.1, 4.5, 4.8, 4.5, 4.1, 4.1, 4.5, 5.3, 6.1,
            6.3,
          ],
          elevationGain: 26,
          elevationMin: 2.8,
          elevationMax: 8.7,
          route: [
            [31.490512, 120.363496], [31.490479, 120.363373], [31.490212, 120.362464],
            [31.490169, 120.362485], [31.489538, 120.36281], [31.488604, 120.363155],
            [31.488012, 120.363356], [31.488001, 120.363307], [31.487989, 120.363257],
            [31.487927, 120.363007], [31.487335, 120.360498], [31.487329, 120.360472],
            [31.486885, 120.358589], [31.486844, 120.358398], [31.486661, 120.357601],
            [31.485875, 120.354276], [31.485765, 120.353843], [31.485678, 120.353459],
            [31.485174, 120.351321], [31.485152, 120.351208], [31.484967, 120.351235],
            [31.484134, 120.351397], [31.482727, 120.351611], [31.482558, 120.351633],
            [31.481283, 120.351831], [31.47906, 120.352129], [31.478945, 120.35214],
            [31.477955, 120.352309], [31.476964, 120.352451], [31.476872, 120.351597],
            [31.476823, 120.351118], [31.477277, 120.351041], [31.477386, 120.351744],
            [31.477441, 120.351835], [31.477524, 120.351894], [31.477689, 120.351857],
            [31.478311, 120.351771], [31.478361, 120.351701], [31.478347, 120.351503],
            [31.478345, 120.35149], [31.478164, 120.350385], [31.478128, 120.350162],
            [31.478027, 120.349703], [31.47801, 120.349625], [31.477966, 120.349428],
            [31.47794, 120.349309], [31.477782, 120.34853], [31.477615, 120.347705],
            [31.477574, 120.347608], [31.477478, 120.347592], [31.477395, 120.347618],
            [31.477224, 120.346867], [31.477212, 120.346792], [31.477028, 120.346869],
            [31.476545, 120.346197], [31.476952, 120.345854], [31.477185, 120.345559],
            [31.477016, 120.344711], [31.476934, 120.344652], [31.476796, 120.344636],
            [31.475984, 120.344943], [31.476796, 120.344636], [31.476934, 120.344652],
            [31.477016, 120.344711], [31.477185, 120.345559], [31.476952, 120.345854],
            [31.476545, 120.346197], [31.477028, 120.346869], [31.477212, 120.346792],
            [31.477599, 120.34661], [31.477863, 120.346503], [31.477978, 120.346463],
            [31.477774, 120.345502], [31.477713, 120.345177], [31.477503, 120.34403],
            [31.477499, 120.344011], [31.47742, 120.343626], [31.477309, 120.343116],
            [31.476607, 120.339785], [31.47604, 120.337246], [31.475904, 120.33658],
            [31.476725, 120.336267], [31.476972, 120.336202], [31.477132, 120.336175],
            [31.47729, 120.33616], [31.477529, 120.336173], [31.477561, 120.335985],
            [31.477443, 120.335967], [31.477214, 120.33599], [31.477443, 120.335967],
            [31.477561, 120.335985], [31.477529, 120.336173], [31.478182, 120.336243],
            [31.47857, 120.33631], [31.47862, 120.336331], [31.4788, 120.336358],
            [31.479939, 120.336481], [31.48006, 120.336567], [31.480236, 120.33713],
            [31.480168, 120.337283], [31.480632, 120.338691], [31.480948, 120.338654],
            [31.480632, 120.338691], [31.480472, 120.338675], [31.480145, 120.338678],
            [31.478887, 120.338668], [31.478966, 120.339239], [31.478979, 120.339386],
            [31.479, 120.339495], [31.479138, 120.340169], [31.479177, 120.340397],
            [31.479207, 120.340976], [31.479271, 120.341285], [31.479417, 120.341955],
            [31.47947, 120.342355], [31.479511, 120.342567], [31.479731, 120.343517],
            [31.47972, 120.343521], [31.479104, 120.343774], [31.478839, 120.343868],
            [31.478661, 120.343912], [31.478516, 120.343927], [31.478226, 120.343901],
            [31.478123, 120.343905], [31.477889, 120.343929], [31.477499, 120.344011],
            [31.477503, 120.34403], [31.477713, 120.345177], [31.477774, 120.345502],
            [31.477978, 120.346463], [31.477992, 120.346536], [31.478243, 120.347771],
            [31.47838, 120.348449], [31.478511, 120.349092], [31.47861, 120.349544],
            [31.478698, 120.350021], [31.478804, 120.350654], [31.47906, 120.352129],
            [31.481204, 120.351842], [31.481283, 120.351831], [31.482558, 120.351633],
            [31.482727, 120.351611], [31.484134, 120.351397], [31.484967, 120.351235],
            [31.485152, 120.351208], [31.486244, 120.351036], [31.487297, 120.350832],
            [31.48736, 120.350822], [31.487375, 120.350944], [31.487564, 120.352438],
            [31.487663, 120.352905], [31.487735, 120.353253], [31.487834, 120.353706],
            [31.488861, 120.357526], [31.488907, 120.357666], [31.489433, 120.359433],
            [31.489447, 120.359486], [31.489646, 120.360254], [31.489783, 120.360798],
            [31.489824, 120.360954], [31.490124, 120.362125], [31.490198, 120.362412],
            [31.490212, 120.362464], [31.490479, 120.363373], [31.490512, 120.363496],
          ],
        },
      ],
    },
    food: {
      hotel: { name: "풀만 우시 뉴 레이크", coords: [31.49262, 120.35842] },
      summary:
        "풀만 우시 뉴 레이크에서 도보 15분·차 6분 안에 열 곳이 모입니다. 완다플라자(震泽路33号) 4층에는 샤오차이위안·따위 훠궈·쿠이리가 나란히 있어 한 건물에서 취향대로 고를 수 있고, 호텔 3층 Le Chinois는 접대용, 700m 안의 만두·찜·롱샤는 혼자 가볍게 먹기 좋습니다. 시내 희성원은 택시로 25분 걸리지만 우시 샤오룽바오의 기준점입니다.",
      tips: [
        "접대·첫날 저녁은 호텔 3층 Le Chinois — 프라이빗룸 23실, 1인 ¥200~350 예산으로 잡기",
        "웨이팅이 긴 小菜园·大渝는 大众点评 앱에서 원격 줄서기(排号)를 걸어 두면 기다리는 시간이 줄어듭니다",
        "4인 이상 회식은 완다플라자 4층 — 小菜园(안휘 가정식) · 大渝(훠궈) · 奎梨(한식 고기) 중에서 고르기",
        "혼밥·가벼운 저녁은 匡记饺子(만두)·浏阳河蒸菜(찜 백반) — 1인 ¥25~50으로 끝납니다",
        "熙盛源은 09:00~22:00 — 12/01 오후 시내 일정과 묶어 낮에 들르는 편이 좋습니다",
        "매운맛이 부담되면 大渝·椒香은 鸳鸯锅(마라·백탕 반반)나 微辣(약간 매움)로 주문",
      ],
      source:
        "가격·평점은 大众点评·高德地图 2026-11-28 조회 값입니다. 좌표는 OpenStreetMap/Esri(WGS-84) 기준으로 변환해 지도에 올렸고, 추정 좌표는 카드에 표시했습니다. 영업시간·가격은 매장 사정에 따라 달라질 수 있습니다.",
      spots: [
        {
          id: "le-chinois",
          no: 1,
          name: "Le Chinois · Duleli",
          nameLocal: "水润轩中餐厅 · 雅澜西餐厅",
          cuisine: "장쑤·광둥 요리",
          area: "hotel",
          areaLabel: "호텔 3층",
          addressLocal: "和风路30号 无锡新湖铂尔曼大酒店 3층",
          coords: [31.49262, 120.35842],
          walkMin: 0,
          driveMin: 0,
          distanceLabel: "호텔 3층 · 엘리베이터로 바로",
          price: "1인 ¥200~350 · 단품 ¥28~",
          menus: [
            { ko: "우시 갈비조림", local: "无锡酱排骨" },
            { ko: "백어 찜", local: "清蒸白鱼" },
            { ko: "게살 샤오룽바오", local: "蟹粉小笼" },
          ],
          tags: ["접대", "회식", "첫날 저녁"],
          note: "프라이빗룸 23실. 고객사 접대나 첫날 저녁처럼 실패하면 안 되는 자리에 가장 무난합니다. 단품·야식 메뉴는 ¥28부터.",
          mapQuery: "Pullman Wuxi New Lake 水润轩",
        },
        {
          id: "linghu-grant",
          no: 2,
          name: "Linghu Grant Restaurant",
          nameLocal: "菱湖大道 和风路 101号",
          cuisine: "깔끔한 중식·런치",
          area: "software",
          areaLabel: "소프트웨어파크 방면",
          addressLocal: "菱湖大道 和风路 101号",
          coords: [31.49349, 120.36941],
          walkMin: 13,
          driveMin: 3,
          distanceLabel: "도보 13분 · 차 3분 (1.0km)",
          price: "1인 ¥100~150",
          menus: [
            { ko: "비즈니스 런치 세트", local: "商务套餐" },
            { ko: "생선 찜", local: "清蒸鱼" },
            { ko: "제철 볶음", local: "时令小炒" },
          ],
          tags: ["점심 미팅", "회식"],
          note: "상대측과 점심을 먹을 때 이동이 짧습니다. 11/30 점심 후보.",
          mapQuery: "Linghu Grant Restaurant Wuxi 和风路101号",
          approx: true,
        },
        {
          id: "kuangji",
          no: 3,
          name: "광지 교자",
          nameLocal: "匡记饺子 新区店",
          cuisine: "만두·동북요리",
          area: "hotel",
          areaLabel: "호텔 남쪽",
          coords: [31.4893, 120.36432],
          walkMin: 9,
          driveMin: 3,
          distanceLabel: "도보 9분 · 670m",
          price: "1인 ¥25~40",
          menus: [
            { ko: "돼지고기 배추만두", local: "猪肉白菜饺子" },
            { ko: "탕수육", local: "锅包肉" },
            { ko: "고기 국수", local: "打卤面" },
          ],
          tags: ["혼밥", "가벼운 저녁", "도착일 저녁"],
          note: "도착일 저녁 후보. 만두 한 접시에 국수면 1인 ¥40 안쪽으로 해결됩니다. 지점이 여럿이라 高德에서 '匡记饺子 新区店'으로 한 번 더 확인하세요.",
          mapQuery: "匡记饺子 新区店 无锡",
          approx: true,
        },
        {
          id: "master-xiong",
          no: 4,
          name: "Master Xiong Lobster",
          nameLocal: "熊先生龙虾 · 净慧东路 1-9号",
          cuisine: "마라롱샤·꼬치·맥주",
          area: "hotel",
          areaLabel: "호텔 남동쪽",
          addressLocal: "净慧东路 1-9号",
          coords: [31.4896, 120.36382],
          walkMin: 8,
          driveMin: 3,
          distanceLabel: "도보 8분 · 610m",
          price: "1인 ¥90~130",
          menus: [
            { ko: "마라 랑샤", local: "麻辣小龙虾" },
            { ko: "꼬치구이", local: "烤串" },
            { ko: "생맥주", local: "冰啤酒" },
          ],
          tags: ["저녁 술자리", "동료와"],
          note: "랑샤 철(여름)엔 웨이팅이 깁니다. 12월엔 꼬치·해산물 볶음 위주 — 저녁에 동료와 맥주 한잔.",
          mapQuery: "净慧东路 1-9号 无锡",
          approx: true,
        },
        {
          id: "xishengyuan",
          no: 5,
          name: "희성원",
          nameLocal: "熙盛源 (健康路店)",
          cuisine: "샤오룽바오·완탕 노포",
          area: "downtown",
          areaLabel: "시내 健康路",
          addressLocal: "健康路 84号 (近学前街)",
          coords: [31.57841, 120.2964],
          walkMin: null,
          driveMin: 25,
          distanceLabel: "택시 25분 · 11.2km",
          price: "1인 ¥24~45",
          rating: "4.8",
          hours: "09:00~22:00",
          menus: [
            { ko: "우시 샤오룽바오 (10개 ¥25)", local: "无锡小笼" },
            { ko: "새우 완탕", local: "开洋馄饨" },
            { ko: "매운 홍탕 완탕", local: "红汤辣馄饨" },
          ],
          tags: ["시내", "현지 노포", "점심"],
          note: "우시 사람들이 줄 서는 노포. 2025년 3월 健康路 원위치로 돌아와 다시 붐빕니다. 12/01 오후 시내 일정과 묶으면 동선이 좋습니다.",
          mapQuery: "熙盛源 健康路店 无锡",
        },
        {
          id: "xiaocaiyuan",
          no: 6,
          name: "샤오차이위안",
          nameLocal: "小菜园新徽菜 · 新吴万达店",
          cuisine: "안후이 가정식",
          area: "wanda",
          areaLabel: "완다플라자",
          addressLocal: "震泽路33号 万达广场",
          coords: [31.4867, 120.36102],
          walkMin: 9,
          driveMin: 3,
          distanceLabel: "도보 9분 · 700m",
          price: "1인 ¥67",
          rating: "4.6",
          menus: [
            { ko: "돌판 마늘새우", local: "石板蒜蓉虾" },
            { ko: "뚝배기 토종닭", local: "地锅本仔鸡" },
            { ko: "소고기 숙주볶음", local: "小炒黄牛肉" },
          ],
          tags: ["회식", "저녁", "가성비"],
          note: "新吴区 안후이 요리 판매 1위. 자극적이지 않아 여러 명이 먹기 좋고 4인 이상이면 1인 ¥60 안쪽. 웨이팅이 길어 大众点评 排号를 권장합니다.",
          mapQuery: "小菜园新徽菜 新吴万达店 无锡",
        },
        {
          id: "dayu",
          no: 7,
          name: "따위 훠궈",
          nameLocal: "大渝火锅 · 新吴万达店 F4",
          cuisine: "쓰촨·충칭 훠궈",
          area: "wanda",
          areaLabel: "완다플라자 4층",
          addressLocal: "震泽路33号 万达广场 F4",
          coords: [31.48673, 120.36094],
          walkMin: 9,
          driveMin: 3,
          distanceLabel: "도보 9분 · 700m",
          price: "1인 ¥110~130",
          menus: [
            { ko: "소 천엽", local: "毛肚" },
            { ko: "마라·백탕 반반", local: "鸳鸯锅" },
            { ko: "새우 완자", local: "虾滑" },
          ],
          tags: ["회식", "저녁"],
          note: "매장이 깨끗하고 응대가 좋아 처음 가는 팀 회식에 무난합니다. 毛肚는 15초만 데쳐야 합니다. 전화 0510-8378-5777.",
          mapQuery: "大渝火锅 无锡新吴万达店",
        },
        {
          id: "kuili",
          no: 8,
          name: "쿠이리",
          nameLocal: "奎梨 · 新吴万达广场店",
          cuisine: "한식 바비큐",
          area: "wanda",
          areaLabel: "완다플라자 4층",
          addressLocal: "震泽路33号 万达广场 4F 4061",
          coords: [31.4865, 120.36122],
          walkMin: 10,
          driveMin: 3,
          distanceLabel: "도보 10분 · 730m",
          price: "1인 ¥84",
          rating: "4.0",
          hours: "11:00~14:00 · 16:30~21:00",
          menus: [
            { ko: "깻잎 소고기무침", local: "紫苏鲜拌嫩牛肉" },
            { ko: "두툼 삼겹살", local: "散养365天厚切五花肉" },
            { ko: "매운 닭발", local: "辣鸡爪" },
          ],
          tags: ["중식이 물릴 때", "회식"],
          note: "3일 연속 중식이 부담스러울 때. 밑반찬·김치가 나오고 상추·깻잎에 싸 먹습니다. 전화 +86 189-5249-6308.",
          mapQuery: "奎梨 无锡新吴万达广场店",
        },
        {
          id: "liuyanghe",
          no: 9,
          name: "류양허 찜요리",
          nameLocal: "浏阳河蒸菜 · 国家软件园",
          cuisine: "후난식 찜 백반",
          area: "software",
          areaLabel: "소프트웨어파크 射手座",
          addressLocal: "震泽路18号 无锡(国家)软件园 射手座",
          coords: [31.49173, 120.36989],
          walkMin: 14,
          driveMin: 3,
          distanceLabel: "도보 14분 · 차 3분 (1.1km)",
          price: "1인 ¥35~50",
          menus: [
            { ko: "고추 생선찜", local: "剁椒鱼头" },
            { ko: "훈제 육류 찜", local: "蒸腊味" },
            { ko: "모듬 찜반찬", local: "小碗蒸菜" },
          ],
          tags: ["혼밥", "가벼운 저녁", "점심"],
          note: "기름기 적고 담백해 3일차 점심에 좋습니다. 반찬을 조금씩 골라 담는 小碗 스타일 — 1인 ¥40 안쪽.",
          mapQuery: "浏阳河蒸菜 无锡 震泽路18号",
        },
        {
          id: "jiaoxiang",
          no: 10,
          name: "자오샹 충칭 훠궈",
          nameLocal: "椒香城门口重庆老火锅",
          cuisine: "충칭 마라 훠궈",
          area: "software",
          areaLabel: "호텔 동쪽 2km",
          addressLocal: "新吴区 震泽路 동쪽 (高德 확인 권장)",
          coords: [31.48998, 120.37891],
          walkMin: 25,
          driveMin: 6,
          distanceLabel: "차 6분 · 1.9km",
          price: "1인 ¥100~120",
          menus: [
            { ko: "소 천엽", local: "毛肚" },
            { ko: "생고기 슬라이스", local: "鲜切牛肉" },
            { ko: "충칭 소기름 육수", local: "牛油锅底" },
          ],
          tags: ["저녁", "매운맛"],
          note: "현지인 비중이 높은 충칭 스타일. 맵기가 세니 微辣로 시작하세요. 출발 전 高德에서 영업 여부를 확인하는 편이 안전합니다.",
          mapQuery: "椒香城门口重庆老火锅 无锡",
          approx: true,
        },
      ],
    },
  },
  {
    slug: "yukuhashi-2027-03",
    kind: "leisure",
    destinationKo: "기타큐슈 · 유쿠하시",
    destinationLocal: "北九州 · 行橋",
    city: "Kitakyushu / Yukuhashi",
    country: "일본",
    startDate: "2027-03-22",
    endDate: "2027-03-26",
    status: "upcoming",
    purpose: "장인어른과 친구분 4인 · 4박 5일 여행",
    partnerName: "일행 4인",
    summary:
      "3/22(월) 인천 16:05 진에어 직항으로 기타큐슈에 도착해 공항에서 렌터카를 인수하고 유쿠하시로 이동, 호텔 루트인 유쿠하시에서 4박 합니다. 4명이 싱글룸 4실을 따로 쓰고 조식은 전 숙박객 무료 뷔페(1층 花茶屋 06:30~09:00)입니다. 3/23·24·26일에는 유쿠하시 인근에서 골프 3라운드(3/25 스오나다CC는 오픈 대기), 3/26(금) 18:30편으로 귀국합니다. 사전 결제 2,280,800원(1인 570,200원), 현장 결제(신용·체크카드 가능) 약 1,685,020원(JPY 205,240)으로 총 약 3,965,820원(1인 약 991,455원) 예상입니다. 렌터카는 자란에서 버젯(델리카·노아·세레나급 7~8인승)으로 다시 예약해 55,800엔 현장 결제이고 면책보상·NOC까지 포함됩니다. 항공·숙소는 트립닷컴, 골프는 자란 골프에서 확정됐고, 3/25 스오나다CC 그린피는 2월 평일 기준 예상 금액으로 넣었습니다.",
    weather: {
      title: "현지 기후",
      headline: "3월 하순 평년 7℃ / 13℃ · 강수일 월 11일",
      source:
        "기타큐슈 3월 기후 평년값(1991–2020)입니다. 예보가 아니므로 실제 날씨와 다를 수 있고, 출발 1주 전부터 실제 예보를 확인해야 합니다.",
      days: [
        {
          date: "2027-03-22",
          label: "3/22 (월)",
          condition: "평년 흐림·비 잦음",
          icon: "cloud",
          high: 13,
          low: 7,
          precip: 0,
          precipLabel: "강수일 11일/월",
          wind: "평년값",
          note: "도착일 · 야간 이동",
        },
        {
          date: "2027-03-23",
          label: "3/23 (화)",
          condition: "평년 흐림·비 잦음",
          icon: "cloud-sun",
          high: 13,
          low: 7,
          precip: 0,
          precipLabel: "강수일 11일/월",
          wind: "평년값",
          note: "골프 1R · 09:04 OUT",
        },
        {
          date: "2027-03-24",
          label: "3/24 (수)",
          condition: "평년 흐림·비 잦음",
          icon: "cloud",
          high: 13,
          low: 7,
          precip: 0,
          precipLabel: "강수일 11일/월",
          wind: "평년값",
          note: "골프 2R · 09:00 OUT",
        },
        {
          date: "2027-03-25",
          label: "3/25 (목)",
          condition: "평년 흐림·비 잦음",
          icon: "cloud-sun",
          high: 13,
          low: 7,
          precip: 0,
          precipLabel: "강수일 11일/월",
          wind: "평년값",
          note: "골프 3R 예정 · 오픈 대기",
        },
        {
          date: "2027-03-26",
          label: "3/26 (금)",
          condition: "평년 흐림·비 잦음",
          icon: "cloud",
          high: 13,
          low: 7,
          precip: 0,
          precipLabel: "강수일 11일/월",
          wind: "평년값",
          note: "골프 4R 08:32 → 18:30 출발",
        },
      ],
      alerts: [
        "3월 하순 평년 최저 7℃·최고 13℃ — 아침·저녁은 7℃ 안팎이라 겉옷이 필요합니다",
        "3월은 한 달에 11일쯤 비가 옵니다 — 우산과 방수 겉옷을 챙기세요",
        "바닷바람이 차가워 체감은 더 낮습니다 — 골프·야외 일정은 바람막이까지",
        "08:30~09:00 티오프는 6~8℃, 맑은 날 낮에는 14~16℃까지 — 얇게 여러 겹 입고 바람막이·핫팩 준비",
        "출발 1주 전부터 실제 예보를 확인하세요 — 이 카드는 예보가 아닌 평년값입니다",
        "렌터카가 스노 타이어 미장착입니다 — 3월 하순에는 눈이 거의 없지만 산길은 서행",
      ],
    },
    flights: [
      {
        direction: "outbound",
        airline: "진에어",
        airlineCode: "LJ",
        flightNo: "LJ385",
        date: "2027-03-22",
        fromCode: "ICN",
        fromName: "인천국제공항 제2터미널",
        fromTime: "16:05",
        toCode: "KKJ",
        toName: "기타큐슈공항",
        toTime: "17:30",
        duration: "1시간 25분",
        direct: true,
        note: "직항 · 시차 없음(한국·일본 모두 UTC+9). 예약 ****2900 · 정산 기준 1,320,800원(할인코드 -12,000원 적용). 수하물: 개인 소지품 1 + 휴대 10kg 1 + 무료 위탁 15kg/인. 온라인 체크인 3/21 16:05 ~ 3/22 14:35(무료 좌석 지정).",
      },
      {
        direction: "return",
        airline: "진에어",
        airlineCode: "LJ",
        flightNo: "LJ386",
        date: "2027-03-26",
        fromCode: "KKJ",
        fromName: "기타큐슈공항",
        toCode: "ICN",
        toName: "인천국제공항 제2터미널",
        fromTime: "18:30",
        toTime: "20:05",
        duration: "1시간 35분",
        direct: true,
        note: "직항 · 시차 없음. 온라인 체크인 3/25 18:30 ~ 3/26 17:00. 국제선 카운터가 크지 않아 16:30까지 도착해 체크인하는 편이 안전합니다.",
      },
    ],
    places: [
      {
        role: "hotel",
        name: "호텔 루트인 유쿠하시",
        nameLocal: "ホテルルートイン行橋",
        address: "3-chōme-5-8 Chūō, Yukuhashi, Fukuoka",
        addressLocal: "〒824-0005 福岡県行橋市中央３丁目５−８",
        phone: "+81-930-26-8711",
        distance: "기타큐슈공항 16.6km / 차 약 31분 (무료 일반도로)",
        note: "체크인 15:00 ~ 체크아웃 10:00 · 4박 · 싱글룸(금연) 4실 · 총 144실 · 조식 전 숙박객 무료 뷔페(1층 花茶屋 06:30~09:00) · 평면 주차 32대 선착순 1박 1대 500엔 · 유쿠하시역 도보 7분",
        mapQuery: "ホテルルートイン行橋 福岡県行橋市中央3丁目5-8",
      },
      {
        role: "airport",
        name: "기타큐슈공항",
        nameLocal: "北九州空港 (KKJ)",
        address: "6 Kūkō Kitamachi, Kokuraminami Ward, Kitakyushu, Fukuoka",
        addressLocal: "〒800-0306 福岡県北九州市小倉南区空港北町6番",
        distance: "숙소에서 16.6km / 차 약 31분 (무료 일반도로 · 국도 10호선)",
        note: "가는 편 도착지·오는 편 출발지 · 24시간 운영 · 국제선 터미널 1층에 렌터카 카운터",
        mapQuery: "北九州空港",
      },
      {
        role: "rental",
        name: "버젯 렌터카 기타큐슈공항점",
        nameLocal: "バジェット・レンタカー 北九州空港店",
        address: "6 Kūkō Kitamachi, Kokuraminami Ward, Kitakyushu, Fukuoka",
        addressLocal: "〒800-0306 福岡県北九州市小倉南区空港北町6番 6432-1 (北九州空港 도착 로비 안)",
        phone: "+81-93-474-0543",
        distance: "도착 로비 안 전용 카운터 · 도보 인수/반납",
        note: "영업 09:00~20:00 · 예약 ****QKI7 · 델리카·노아·세레나급 7~8인승 · 인수 3/22 19:00 / 반납 3/26 15:30",
        mapQuery: "バジェットレンタカー 北九州空港店",
      },
      {
        role: "station",
        name: "유쿠하시역",
        nameLocal: "JR行橋駅 (日豊本線)",
        distance: "호텔에서 도보 7분",
        note: "호텔 주변 식당·편의점은 역 앞 상점가 쪽이 많습니다 · 코쿠라까지 특급 약 15분",
        mapQuery: "JR行橋駅",
      },
    ],
    timeline: [
      {
        date: "2027-03-22",
        label: "3/22 (월) · 1일차 · 인천 출발 · 유쿠하시 도착",
        items: [
          {
            time: "14:05",
            title: "인천공항 제2터미널 도착",
            detail: "LJ385 출발 2시간 전. 체크인·수하물 위탁(15kg/인)·보안검색",
            place: "인천국제공항 (ICN T2)",
            kind: "travel",
          },
          {
            time: "16:05",
            title: "LJ385 출발",
            detail: "직항 1시간 25분 · 시차 없음",
            place: "ICN T2 → KKJ",
            kind: "travel",
          },
          {
            time: "17:30",
            title: "기타큐슈공항 도착",
            detail: "입국심사·수하물 수취. Visit Japan Web QR을 미리 띄워 두기",
            place: "기타큐슈공항 (KKJ)",
            kind: "travel",
          },
          {
            time: "17:55",
            title: "공항 1층 세븐일레븐 ATM에서 엔화 인출",
            detail:
              "세븐은행 ATM · 한국어 화면 · 1회 10만 엔 — 렌터카 인수 전에 한 번에 넉넉히 뽑기 (순서는 '엔화 현금' 섹션)",
            place: "기타큐슈공항 1층 세븐일레븐",
            kind: "buffer",
          },
          {
            time: "18:20",
            title: "렌터카 카운터로 이동",
            detail: "도착 로비 안 버젯 전용 카운터(영업 09:00~20:00). 여권·운전면허·국제면허·주 운전자 명의 IC칩 카드 준비",
            place: "KKJ 터미널 1층",
            kind: "buffer",
          },
          {
            time: "19:00",
            title: "렌터카 인수 (델리카·노아·세레나급 7~8인승)",
            detail: "예약 ****QKI7 · 면책보상(CDW)+세이프티팩(NOC) 포함이라 추가 보험 불필요. 카내비·ETC 단말기 포함(ETC 카드는 현장 확인), 현장 결제 JPY 55,800",
            place: "버젯 렌터카 기타큐슈공항점",
            kind: "drive",
          },
          {
            time: "19:10",
            title: "공항 → 유쿠하시 출발",
            detail: "무료 일반도로(국도 10호선) 약 31분·16.6km — 통행료 없음. 좌측통행 확인",
            place: "기타큐슈공항 → 호텔",
            kind: "drive",
          },
          {
            time: "19:40",
            title: "호텔 도착 · 주차",
            detail: "평면 주차장 32대 선착순, 1박 1대 500엔(15:00~익일 10:00). 만차면 제휴·코인파킹 안내 후 500엔 초과분 프런트 환급",
            place: "호텔 루트인 유쿠하시",
            kind: "drive",
          },
          {
            time: "20:00",
            title: "체크인 (싱글룸 4실)",
            detail: "4명 각 1실(금연). 조식은 전 숙박객 무료 뷔페(1층 花茶屋 06:30~09:00). 현장 숙박세 JPY 200/인·박 = 4명 4박 JPY 3,200 별도 결제",
            place: "호텔 루트인 유쿠하시",
            kind: "checkin",
          },
          {
            time: "20:30",
            title: "저녁",
            detail: "호텔에서 도보 7분 유쿠하시역 앞 상점가, 또는 공항에서 오는 길에 들르기",
            place: "유쿠하시역 주변",
            kind: "meal",
          },
        ],
      },
      {
        date: "2027-03-23",
        label: "3/23 (화) · 2일차 · 골프 1R · 카츠야마고쇼CC",
        items: [
          {
            time: "07:00",
            title: "기상 · 아침",
            detail: "1층 花茶屋 무료 뷔페 06:30~09:00 — 07:00쯤 든든히 먹고 출발",
            kind: "meal",
          },
          {
            time: "07:50",
            title: "호텔 출발 → 카츠야마고쇼CC",
            detail: "8.8km · 차 약 20분 (국도 496호 → 현도 34호 → 현도 58호)",
            place: "호텔 루트인 유쿠하시 → 勝山御所カントリークラブ",
            kind: "drive",
          },
          {
            time: "08:10",
            title: "골프장 도착 · 접수",
            detail: "골프백 4개 하차 · 로커 JPY 330/인 별도 · 클럽하우스에서 그린피 정산",
            place: "카츠야마고쇼CC (勝山御所)",
            kind: "tour",
          },
          {
            time: "09:04",
            title: "OUT 09:04 티오프 (4인)",
            detail: "4인 한정 · 점심 포함 · 셀프 18홀 — 예약 ****4ebd",
            place: "카츠야마고쇼CC",
            kind: "tour",
          },
          {
            time: "14:00",
            title: "라운드 종료 · 정산",
            detail: "4인 JPY 35,120 현장 결제(신용·체크카드 가능) · 1인 8,780엔 · 로커비 별도",
            place: "카츠야마고쇼CC",
            kind: "tour",
          },
          {
            time: "14:30",
            title: "호텔 복귀 · 휴식",
            detail: "약 20분 · 오후는 자유 시간으로 비워 둡니다",
            place: "호텔 루트인 유쿠하시",
            kind: "rest",
          },
          {
            time: "18:00",
            title: "저녁",
            detail: "유쿠하시역 앞 상점가 또는 코쿠라(특급 15분)",
            kind: "meal",
          },
          {
            time: "21:00",
            title: "호텔 복귀",
            kind: "rest",
          },
        ],
      },
      {
        date: "2027-03-24",
        label: "3/24 (수) · 3일차 · 골프 2R · 교토CC",
        items: [
          {
            time: "07:00",
            title: "기상 · 아침",
            detail: "1층 花茶屋 무료 뷔페(06:30~09:00) — 07:00에 먹고 출발",
            kind: "meal",
          },
          {
            time: "07:45",
            title: "호텔 출발 → 교토CC",
            detail: "10.3km · 차 약 22분 (미야코마치 방면 · 무료 일반도로)",
            place: "호텔 루트인 유쿠하시 → 京都カントリー倶楽部",
            kind: "drive",
          },
          {
            time: "08:10",
            title: "골프장 도착 · 접수",
            detail: "페어웨이 카트 진입 가능 · 점심 포함 평일 플랜 · 그린피 4인 JPY 34,800",
            place: "교토CC (京都カントリー倶楽部)",
            kind: "tour",
          },
          {
            time: "09:00",
            title: "OUT 09:00 티오프 (4인)",
            detail: "2인 보증 · 할증 없음 · 셀프 18홀 — 예약 ****4ec0",
            place: "교토CC",
            kind: "tour",
          },
          {
            time: "14:00",
            title: "라운드 종료 · 정산",
            detail: "4인 JPY 34,800 현장 결제(신용·체크카드 가능) · 1인 8,700엔",
            place: "교토CC",
            kind: "tour",
          },
          {
            time: "14:30",
            title: "호텔 복귀 · 휴식",
            detail: "약 22분 · 오후는 자유 시간",
            place: "호텔 루트인 유쿠하시",
            kind: "rest",
          },
          {
            time: "18:30",
            title: "저녁",
            detail: "유쿠하시 시내 또는 코쿠라(특급 15분)",
            kind: "meal",
          },
          {
            time: "21:00",
            title: "호텔 복귀",
            kind: "rest",
          },
        ],
      },
      {
        date: "2027-03-25",
        label: "3/25 (목) · 4일차 · 골프 3R 예정 · 스오나다CC (오픈 대기)",
        draft: true,
        items: [
          {
            time: "07:00",
            title: "기상 · 아침",
            detail: "1층 花茶屋 무료 뷔페(06:30~09:00) — 07:00에 먹고 출발",
            kind: "meal",
          },
          {
            time: "07:50",
            title: "호텔 출발 → 스오나다CC (예정)",
            detail: "약 20km · 차 약 32~35분 (무료 국도 10호선) · 티오프 시간은 3월 예약 오픈 후 확정",
            place: "호텔 루트인 유쿠하시 → 周防灘カントリークラブ",
            kind: "drive",
          },
          {
            time: "08:20",
            title: "골프장 도착 · 접수 (예정)",
            place: "스오나다CC (周防灘)",
            kind: "tour",
          },
          {
            time: "09:00",
            title: "오전 티오프 (예정)",
            detail: "자란 골프 3월분 미오픈 — 12월 말~1월 초 열리면 오전으로 예약. 참고가 2월 평일 점심 포함 1인 약 JPY 9,800 (4인 약 39,200엔, 비용 정산에 예상으로 포함)",
            place: "스오나다CC",
            kind: "tour",
          },
          {
            time: "13:30",
            title: "라운드 종료 · 호텔 복귀 (예정)",
            detail: "약 32~35분 · 티오프 시간이 정해지면 전체 시간표를 다시 맞춥니다",
            place: "호텔 루트인 유쿠하시",
            kind: "rest",
          },
          {
            time: "18:30",
            title: "오는편 온라인 체크인 시작",
            detail: "LJ386 온라인 체크인 3/25 18:30 ~ 3/26 17:00 — 4명 좌석 미리 지정",
            kind: "buffer",
          },
          {
            time: "20:00",
            title: "짐 정리 · 주유 계획",
            detail: "귀국일 07:05 체크아웃·15:30 반납 대비. 골프백 4개와 캐리어 적재 순서 확인",
            kind: "rest",
          },
        ],
      },
      {
        date: "2027-03-26",
        label: "3/26 (금) · 5일차 · 골프 4R · 체크아웃 · 반납 · 귀국",
        notice: {
          title: "3/26 마지막 날 — 이 순서만 지키세요",
          items: [
            "06:20 기상 — 세면하고 짐부터 정리합니다",
            "06:30 1층 花茶屋에서 조식 — 오픈 직후라 사람이 적을 때 20~30분 안에 먹고 올라옵니다",
            "07:05 체크아웃 — 숙박세를 내고 캐리어·골프백 4개를 차에 싣습니다",
            "07:15 골프장으로 출발 (약 20분)",
            "08:32 티오프 — 라운드 후 바로 공항으로 갑니다 (15:30 렌터카 반납)",
          ],
        },
        items: [
          {
            time: "06:20",
            title: "기상 · 짐 정리",
            detail: "객실 4실 퇴실 준비. 충전기·여권·지갑 마지막 확인",
            kind: "rest",
          },
          {
            time: "06:30",
            title: "조식 (1층 花茶屋)",
            detail: "무료 뷔페 06:30 오픈 — 08:32 티업이라 오픈 직후에 먹고 방에서 마저 정리",
            kind: "meal",
          },
          {
            time: "07:05",
            title: "체크아웃 · 차량에 짐 적재",
            detail: "10:00 이전 체크아웃 · 숙박세 JPY 3,200 정산 · 캐리어와 골프백 4개를 렌터카에 적재",
            place: "호텔 루트인 유쿠하시",
            kind: "checkin",
          },
          {
            time: "07:15",
            title: "호텔 출발 → 카츠야마고쇼CC",
            detail: "8.8km · 차 약 20분 · 짐을 실은 채로 이동",
            place: "호텔 → 勝山御所カントリークラブ",
            kind: "drive",
          },
          {
            time: "07:35",
            title: "골프장 도착 · 접수",
            detail:
              "로커 JPY 330/인 별도 · 그린피 4인 JPY 35,120 현장 결제(신용·체크카드 가능) (예약 ****4ec5)",
            place: "카츠야마고쇼CC (勝山御所)",
            kind: "tour",
          },
          {
            time: "08:32",
            title: "IN 08:32 티오프 (4인)",
            detail: "그날 가장 이른 오전 티오프 · 점심 포함 · 셀프 18홀 · 12:40 전후 종료 예상",
            place: "카츠야마고쇼CC",
            kind: "tour",
          },
          {
            time: "12:40",
            title: "라운드 종료 · 출발 준비",
            detail: "클럽하우스에서 정산 후 골프백 적재",
            place: "카츠야마고쇼CC",
            kind: "tour",
          },
          {
            time: "12:50",
            title: "골프장 출발 → 기타큐슈공항",
            detail:
              "약 25.6km · 약 40분 · 무료 일반도로(국도 201호선 → 県道254호선 → 県道245호선) — 통행료 없음", 
            place: "카츠야마고쇼CC → 기타큐슈공항",
            kind: "drive",
          },
          {
            time: "13:30",
            title: "주유",
            detail: "공항 인근 주유소에서 만땅 · 영수증 보관", 
            kind: "drive",
          },
          {
            time: "13:50",
            title: "기타큐슈공항 도착 · 렌터카 반납",
            detail: "예약 15:30보다 이른 반납 · 연료·차량 상태 확인 후 영수증 수령",
            place: "버젯 렌터카 기타큐슈공항점",
            kind: "drive",
          },
          {
            time: "14:30",
            title: "터미널에서 대기 · 짐 정리",
            detail: "국제선 카운터 오픈 전 — 골프백 위탁 방법·요금은 카운터에서 확인",
            place: "기타큐슈공항 국제선",
            kind: "rest",
          },
          {
            time: "16:30",
            title: "LJ386 체크인",
            detail: "위탁 15kg/인 · 보안검색 — 골프백 위탁 방법은 카운터에서 확인",
            place: "기타큐슈공항 국제선",
            kind: "travel",
          },
          {
            time: "18:30",
            title: "LJ386 출발",
            detail: "직항 1시간 35분",
            place: "KKJ → ICN T2",
            kind: "travel",
          },
          {
            time: "20:05",
            title: "인천공항 도착",
            detail: "입국심사·수하물 수취 후 귀가",
            place: "인천국제공항 (ICN T2)",
            kind: "travel",
          },
        ],
      },
    ],
    checklist: [
      {
        id: "passport",
        label: "여권 원본 (4명)",
        detail: "유효기간 6개월 이상 · 전원 확인",
        category: "서류",
      },
      {
        id: "idp",
        label: "국제운전면허증 (1949 제네바 협약)",
        detail: "출발 전 도로교통공단에서 발급 · 1년 유효",
        category: "서류",
      },
      {
        id: "license",
        label: "한국 운전면허증 원본",
        detail: "국제면허와 함께 지참 — 국제면허만으로는 인수 불가",
        category: "서류",
      },
      {
        id: "booking",
        label: "예약 확인서 오프라인 저장",
        detail: "항공 ****2900 · 호텔 ****5443 · 렌터카 ****QKI7 (끝 4자리만 저장)",
        category: "서류",
      },
      {
        id: "vjw",
        label: "Visit Japan Web 등록 (4명)",
        detail: "입국·세관 QR을 출발 전에 캡처 — 공항 와이파이에 의존하지 않기",
        category: "서류",
      },
      {
        id: "driver-card",
        label: "주 운전자 명의 IC칩 신용카드",
        detail: "유니온페이 불가 · 인수와 요금 결제에 필요",
        category: "운전",
      },
      {
        id: "extra-drivers",
        label: "추가 운전자 등록 확인",
        detail: "예약은 대표 운전자 1명 — 함께 운전할 사람은 인수 시 면허증 확인 후 등록",
        category: "운전",
      },
      {
        id: "etc",
        label: "ETC 카드·내비게이션",
        detail: "카내비·ETC 단말기 포함 · ETC 카드 대여는 지점(093-474-0543) 사전 확인 진행 중 · 통행료는 별도 정산",
        category: "운전",
      },
      {
        id: "insurance",
        label: "렌터카 보상 중복 가입 주의",
        detail: "면책보상(CDW)+세이프티팩(NOC) 예약에 포함 — 카운터 권유 보험은 거절",
        category: "운전",
      },
      {
        id: "fuel",
        label: "연료 정책 확인",
        detail: "인수 시 주유 조건 확인 · 반납 전 만땅",
        category: "운전",
      },
      {
        id: "golf-japanese",
        label: "교토CC 일본어 소통 가능자 동반 확인",
        detail: "3/24 플랜 조건 — 일본어 외 대응 스태프가 없어 가능자가 없으면 현장 문제",
        category: "골프",
      },
      {
        id: "golf-locker",
        label: "로커비 JPY 330/인 (카츠야마고쇼 2회)",
        detail: "3/23·3/26 그린피에 미포함 — 클럽하우스에서 별도 결제",
        category: "골프",
      },
      {
        id: "golf-bags",
        label: "골프백 4개 적재 확인",
        detail: "7~8인승 밴 3열 폴딩 후 4인 캐리어와 동시 적재 가능한지 인수 시 확인",
        category: "골프",
      },
      {
        id: "golf-suonada",
        label: "3/25 스오나다CC 3월 티타임 오픈 확인",
        detail: "자란 골프에 12월 말~1월 초 오픈 예정 — 열리면 오전 티업으로 예약",
        category: "골프",
      },
      {
        id: "adapter",
        label: "100V 돼지코 어댑터",
        detail: "일본은 A형 콘센트 · 100V",
        category: "장비",
      },
      {
        id: "charger",
        label: "차량용 충전기·케이블",
        detail: "렌터카에 USB 충전이 없는 경우 대비",
        category: "장비",
      },
      {
        id: "luggage",
        label: "캐리어·골프백 적재 확인",
        detail: "델리카·노아·세레나급 7~8인승 3열 폴딩 — 4인 캐리어 + 골프백 4개 적재 여유 확인",
        category: "장비",
      },
      {
        id: "esim",
        label: "로밍 또는 eSIM",
        detail: "4명 데이터 · 폰 구글맵 내비게이션용으로 최소 1대는 넉넉히",
        category: "장비",
      },
      {
        id: "phone-holder",
        label: "휴대폰 거치대·충전 케이블",
        detail: "폰 구글맵 내비를 차 안에서 보기 좋게 — 대시보드의 '폰 구글맵 내비 시작' 버튼 사용",
        category: "장비",
      },
      {
        id: "meds",
        label: "상비약",
        detail: "소화제·진통제·밴드",
        category: "건강",
      },
      {
        id: "jacket",
        label: "겉옷·바람막이",
        detail: "평년 7~13℃ · 아침저녁 쌀쌀 · 이른 티오프 대비",
        category: "건강",
      },
      {
        id: "cash",
        label: "엔화 현장 결제분 (렌터카·골프 카드 가능)",
        detail:
          "렌터카 JPY 55,800 + 숙박세 JPY 3,200 + 주차 4박 JPY 2,000 + 그린피 4회 JPY 144,240(카드 가능 · 3/25 스오나다 예상 포함) = 현장 JPY 205,240 · 식사·간식 1인 3만 엔 별도",
        category: "결제",
      },
      {
        id: "toss-account",
        label: "토스뱅크 외화통장 개설·엔화 환전",
        detail: "출국 전 토스 앱에서 JPY 환전 — 체크카드 결제계좌로 연결",
        category: "결제",
      },
      {
        id: "toss-link",
        label: "체크카드 결제계좌 = 외화통장 연결",
        detail: "원화통장만 연결하면 인출액의 1% + US$3 발생",
        category: "결제",
      },
      {
        id: "toss-block",
        label: "해외 결제·출금 차단 OFF 확인",
        detail: "차단돼 있으면 ATM에서 카드가 거절됩니다",
        category: "결제",
      },
      {
        id: "atm-first",
        label: "첫 인출은 공항 1층 세븐일레븐 ATM",
        detail: "세븐은행 ATM · 한국어 화면 · 청구 통화는 엔화(JPY) 선택",
        category: "결제",
      },
      {
        id: "toll",
        label: "통행료·주유비 예산",
        detail: "비용 합계에 미포함 — ETC·주유 별도",
        category: "결제",
      },
    ],
    notes: [
      {
        title: "항공",
        icon: "✈️",
        items: [
          "가는 편 LJ385 ICN T2 16:05 → KKJ 17:30 (직항 1시간 25분, 시차 없음)",
          "오는 편 LJ386 KKJ 18:30 → ICN T2 20:05 (직항 1시간 35분)",
          "수하물: 개인 소지품 1 + 휴대 10kg 1 + 무료 위탁 15kg/인 — 4명 합산 아님, 1인 기준",
          "온라인 체크인: 가는 편 3/21 16:05~3/22 14:35, 오는 편 3/25 18:30~3/26 17:00",
          "예약 ****2900 · 1,320,800원 정산(할인 -12,000원 적용)",
        ],
      },
      {
        title: "숙소",
        icon: "🏨",
        items: [
          "호텔 루트인 유쿠하시 — 3/22 15:00 이후 체크인, 3/26 10:00 이전 체크아웃(4박)",
          "싱글룸(금연) 4실 · 각 스몰 더블침대 1개 · 1인 1실",
          "조식 포함 — 전 숙박객 무료 뷔페, 1층 花茶屋 06:30~09:00 · 30여 가지 일·양식",
          "3/26(금)은 08:32 티업 — 06:30 오픈 직후 식사하고 07:05 체크아웃",
          "사전 결제 960,000원 + 현장 숙박세 JPY 3,200(1인 1박 200엔 × 4명 × 4박)",
          "무료 취소 2027-03-18 23:59 이전(현지 시간) — 이후에는 취소 수수료",
          "주차 평면 32대 선착순 · 1박 1대 500엔(4박 2,000엔) · 15:00~익일 10:00 · 만차 시 제휴·코인파킹 이용 후 500엔 초과분 프런트 환급",
          "내비 검색이 안 되면 MAP 코드 96 807 841*57 입력 — 호텔 공식 안내",
        ],
      },
      {
        title: "렌터카",
        icon: "🚐",
        items: [
          "델리카·노아·세레나급 7~8인승 밴(금연, AT) — 자란 렌터카에서 버젯으로 예약 ****QKI7",
          "3/22 19:00 기타큐슈공항점 인수 → 3/26 15:30 반납 (도착 로비 안 전용 카운터, 영업 09:00~20:00)",
          "면책보상(CDW) + 세이프티팩(NOC) 포함 — 현지 카운터 추가 보험 불필요",
          "카내비·ETC 단말기 포함 · ETC 카드 대여는 지점(093-474-0543) 사전 확인 진행 중, 통행료는 별도",
          "JPY 64,200 − 쿠폰 8,400엔 = 55,800엔 전액 현장 결제(주 운전자 명의 IC칩 카드) · 보증금은 카운터 확인",
          "무료 취소 2027-03-15까지 · 출발 6~3일 전 20% · 2~1일 전 30% · 당일 100% (온라인 취소 마감 전날 17:00)",
          "기존 트립닷컴 닛산 예약(****3444)은 전액 무료 취소 완료 — 선결제 159,965원 환불",
        ],
      },
      {
        title: "골프",
        icon: "⛳",
        items: [
          "3/23·24·26 3라운드 확정 — 대표자 1인 명의로 예약하고 동반자 3명 등록 완료 (현장 결제 · 신용·체크카드 가능)",
          "3/25 스오나다CC는 3월분 미오픈 — 자란 골프에 12월 말~1월 초 오픈, 열리면 오전 티업으로 예약",
          "교토CC(3/24)는 일본어로 소통할 수 있는 사람 동반이 조건 — 일본어 외 대응 스태프 없음",
          "카츠야마고쇼(3/23·26)는 4인 한정 플랜 — 인원이 줄면 요금이 오르고 로커 330엔은 별도",
          "취소·변경은 플레이 전날 23:59까지 자란 골프 웹에서 — 이후는 골프장 직접 연락",
        ],
      },
      {
        title: "운전·교통",
        icon: "🛣️",
        items: [
          "일본은 좌측통행 — 첫 운전이면 공항 주차장에서 잠깐 감각 익히기",
          "국제운전면허증(1949 제네바 협약) + 한국 면허증 원본 + 여권 3종 모두 필요",
          "주 운전자 명의 IC칩 신용카드 필수 — 유니온페이 불가, 렌터카 결제도 카드로",
          "공항↔호텔 16.6km·약 31분, 무료 일반도로(국도 10호선) — 통행료 없음",
          "3/26 골프장→공항 25.6km·약 40분, 무료 일반도로(국도 201호선 → 県道254호선 → 県道245호선) — 통행료 없음",
          "고속도로 통행료·주유비는 비용 합계에 미포함 — 별도 정산",
        ],
      },
      {
        title: "입국·서류",
        icon: "🛂",
        items: [
          "한국 여권은 일본 단기체류 비자 면제(90일 이내) — 관광 목적",
          "Visit Japan Web에 4명을 미리 등록하고 입국·세관 QR을 캡처",
          "여권 유효기간 6개월 이상 확인 — 2027년 3월 기준",
          "숙소 투숙 시 여권 제시 — 4실 모두 체크인 시 필요",
          "예약 확인서는 PDF·캡처로 폰에 저장(와이파이 없이도 열리게)",
        ],
      },
      {
        title: "비용",
        icon: "💴",
        items: [
          "사전 결제 2,280,800원 (항공 1,320,800 + 호텔 960,000) · 1인 570,200원",
          "현장 결제(신용·체크카드 가능) 약 1,685,020원 (렌터카 JPY 55,800 + 숙박세 JPY 3,200 + 주차 JPY 2,000 + 골프 4회 JPY 144,240) · 1인 약 421,255원",
          "총 예상 약 3,965,820원 · 1인 약 991,455원",
          "기존 정산 입금액 2,440,800원 중 렌터카 160,000원은 트립닷컴 예약 취소로 환불되어, 새 버젯 렌터카 현장 결제분으로 바뀌었습니다",
          "3/25 스오나다CC 그린피는 3월 미오픈이라 2월 평일 점심 포함 참고가(1인 약 9,800엔)를 예상으로 넣음 — 오픈 후 확정. 로커비·주유·ETC·식비는 별도",
          "엔화 원화 환산은 1 JPY ≈ 8.21원 기준 추정이라 환율에 따라 달라짐",
        ],
      },
      {
        title: "엔화·ATM",
        icon: "🏧",
        items: [
          "ATM은 세븐일레븐 안 '세븐은행 ATM'만 — 한국어 화면, 1회 10만 엔",
          "이온(AEON)·로손·패밀리마트 ATM은 기기 수수료가 붙을 수 있어 피합니다",
          "토스 체크카드는 월 5회·누적 US$700까지 토스 수수료 면제 — 공항에서 한 번에",
          "출국 전 토스 앱: 외화통장 개설→결제계좌 연결→해외 차단 OFF",
          "ATM 마지막 화면의 청구 통화는 반드시 '엔화(JPY)' — 원화는 환율 손해",
        ],
      },
      {
        title: "현지",
        icon: "🌤️",
        items: [
          "3월 하순 평년 7~13℃ · 한 달에 11일쯤 비 — 우산과 방수 겉옷",
          "유쿠하시는 기타큐슈 남쪽 조용한 도시 — 식당·편의점은 역 앞 상점가 쪽",
          "코쿠라까지 특급 약 15분 — 저녁 외식 반경을 넓힐 수 있음",
          "일본 주유소는 셀프·풀서비스가 섞여 있으니 '만땅(満タン)'을 확실히",
          "긴급: 경찰 110 · 구급·화재 119",
        ],
      },
    ],
    links: [
      {
        label: "Visit Japan Web",
        href: "https://services.digital.go.jp/en/visit-japan-web/",
        note: "입국·세관 QR 사전 등록 (무료)",
      },
      {
        label: "기타큐슈공항",
        href: "https://www.kitakyu-air.jp/",
        note: "국제선 운항·터미널 안내",
      },
      {
        label: "호텔 루트인 유쿠하시",
        href: "https://www.route-inn.co.jp/hotel_list/fukuoka/index_hotel_id_510/",
        note: "공식 사이트 · 주차·조식 안내",
      },
      {
        label: "버젯 렌터카 기타큐슈공항점",
        href: "https://www.budgetrentacar.co.jp/shop/fukuoka/0027/",
        note: "지점 안내 · 도착 로비 카운터 · 영업 09:00~20:00",
      },
      {
        label: "자란 골프",
        href: "https://golf-jalan.net/",
        note: "골프 3건 예약 · 변경·취소는 플레이 전날 23:59까지",
      },
      {
        label: "숙소 지도",
        href: "https://www.google.com/maps/search/?api=1&query=%E3%83%9B%E3%83%86%E3%83%AB%E3%83%AB%E3%83%BC%E3%83%88%E3%82%A4%E3%83%B3%E8%A1%8C%E6%A9%8B",
        note: "유쿠하시역·주변 식당",
      },
      {
        label: "기타큐슈공항 가는 길",
        href: "https://www.google.com/maps/dir/?api=1&origin=%E3%83%9B%E3%83%86%E3%83%AB%E3%83%AB%E3%83%BC%E3%83%88%E3%82%A4%E3%83%B3%E8%A1%8C%E6%A9%8B&destination=%E5%8C%97%E4%B9%9D%E5%B7%9E%E7%A9%BA%E6%B8%AF&travelmode=driving",
        note: "호텔 → 공항 16.6km · 약 31분 (무료 일반도로)",
      },
      {
        label: "세븐은행 ATM 이용 안내",
        href: "https://www.sevenbank.co.jp/intlcard/service3.html",
        note: "한국어 화면 · 1회 10만 엔",
      },
    ],
    lodging: {
      name: "호텔 루트인 유쿠하시",
      shortName: "루트인 유쿠하시",
      nameLocal: "ホテルルートイン行橋",
      bookingRef: "****5443",
      addressLocal: "〒824-0005 福岡県行橋市中央３丁目５−８",
      addressEn: "3-chōme-5-8 Chūō, Yukuhashi, Fukuoka",
      phone: "+81-930-26-8711",
      checkIn: "2027-03-22(월) 15:00 이후",
      checkOut: "2027-03-26(금) 10:00 이전",
      nights: 4,
      rooms: "싱글룸(금연) 4실",
      roomDetail: "1인 1실 · 스몰 더블침대 1개 · 정원 1인/실",
      breakfast: "무료 포함 · 1층 花茶屋 06:30~09:00",
      cancellation: "2027-03-18(목) 23:59 이전 무료 취소 (현지 시간)",
      payment: "960,000원 사전 결제 완료",
      localTax: "현장 숙박세 JPY 3,200 별도 (1인 1박 200엔 × 4명 × 4박)",
      parking: "1박 1대 500엔(4박 2,000엔) · 평면 32대 선착순 · 15:00~익일 10:00 · 만차 시 500엔 초과분 환급",
      access: "기타큐슈공항에서 차 약 31분 (무료 일반도로) · 유쿠하시역 도보 7분",
      mapQuery: "ホテルルートイン行橋 福岡県行橋市中央3丁目5-8",
      nav: {
        url: "https://www.google.com/maps/dir/?api=1&origin=33.839009,131.033516&destination=33.727744,130.972976&travelmode=driving",
        label: "폰 구글맵 내비 시작",
        note: "누르면 폰에 설치된 구글맵 내비게이션이 기타큐슈공항 → 호텔 루트-인 유쿠하시로 바로 시작됩니다. 차량 내비는 보조로만 쓰세요.",
      },
      notes: [
        "총 144실 — 4실을 4명이 1인 1실로 사용",
        "조식은 전 숙박객 무료 뷔페(1층 花茶屋 06:30~09:00, 30여 가지 일·양식) — 예약에 포함",
        "3/26은 08:32 티업이라 06:30 오픈 직후 식사하고 07:05 체크아웃",
        "주차는 평면 32대 선착순 — 늦으면 제휴 주차장(타임즈 행교 중앙3초메) 안내, 500엔 초과분 환급",
        "내비 검색이 안 되면 MAP 코드 96 807 841*57 입력",
        "4박 내내 같은 방이면 짐을 풀어 두고 지낼 수 있음",
      ],
    },
    car: {
      company: "자란 렌터카 · 버젯 렌터카",
      bookingRef: "****QKI7",
      carClass: "델리카·노아·세레나급 7~8인승 밴",
      shortName: "7~8인승 밴",
      transmission: "오토",
      seats: "7~8인승 왜건(WAX) · 금연",
      luggageNote: "3열 폴딩으로 4인 캐리어와 골프백 4개 적재 — 인수 시 실제 적재 확인",
      pickup: "2027-03-22(월) 19:00",
      dropoff: "2027-03-26(금) 15:30",
      branch: {
        name: "기타큐슈공항점",
        nameLocal: "バジェット・レンタカー 北九州空港店",
        hours: "09:00~20:00",
        phone: "+81-93-474-0543",
        address: "〒800-0306 福岡県北九州市小倉南区空港北町6番 6432-1",
        access: "기타큐슈공항 도착 로비 안 버젯 전용 카운터 · 도보 인수/반납",
        mapQuery: "バジェットレンタカー 北九州空港店",
      },
      extras: [
        { label: "카내비게이션", detail: "1대 포함" },
        { label: "ETC 단말기", detail: "차재기 포함 · ETC 카드는 지점 사전 확인 진행 중(093-474-0543)" },
        { label: "면책보상(CDW)", detail: "대형차·왜건 포함" },
        { label: "세이프티팩(NOC)", detail: "대형차·왜건 포함" },
        { label: "타이어", detail: "노멀 타이어 · 체인 대여 없음" },
      ],
      insurance: {
        name: "면책보상(CDW) + 세이프티팩(NOC)",
        coverage: ["자기부담금 면책", "NOC(휴차 보상)", "예약 금액에 포함"],
        caution:
          "면책보상·세이프티팩이 예약에 포함돼 있어 현지 추가 보험은 필요 없습니다. ETC 카드 대여만 지점(093-474-0543)에 사전 확인 중입니다.",
      },
      payment: {
        prepaid: "없음 — 전액 현장 결제",
        onsite: "JPY 55,800 (약 458,118원) — 64,200엔에서 8,400엔 쿠폰 적용",
        total: "JPY 55,800 (약 458,118원)",
        deposit: "보증금·결제 수단은 카운터 확인 (주 운전자 명의 카드 필요)",
      },
      cancellation: "2027-03-15까지 무료 취소 · 6~3일 전 20% · 2~1일 전 30% · 당일 100% (온라인 취소는 전날 17:00까지)",
      documents: [
        {
          icon: "🛂",
          label: "유효한 여권 원본",
          detail: "운전자 전원",
        },
        {
          icon: "🪪",
          label: "한국 운전면허증 + 국제운전면허증",
          detail: "국제면허는 1949년 제네바 협약 기준",
        },
        {
          icon: "💳",
          label: "주 운전자 명의 IC칩 신용카드",
          detail: "유니온페이 불가 · 요금 결제에도 사용",
        },
      ],
      guide: {
        title: "버젯 렌터카 타고 나오기 — 이 순서대로만 하시면 됩니다",
        intro:
          "공항 1층 도착 로비 오른쪽에 버젯 전용 카운터가 있어 셔틀버스를 타지 않고 걸어서 바로 차를 받습니다. 카운터에서 서류 3가지를 내고 55,800엔만 확인하시면 끝이고, 3/26(금) 15:30까지 만땅 주유해서 같은 곳에 돌려주시면 됩니다.",
        steps: [
          {
            no: "1",
            when: "3/22(월) 17:30 공항 도착 직후",
            title: "도착 로비 오른쪽, 버젯 카운터로",
            detail:
              "입국심사와 짐 찾기를 마치고 1층 도착 로비로 나오면, 오른쪽에 버젯 전용 카운터가 보입니다. 셔틀버스는 타지 않습니다 — 카운터에서 접수하면 바로 옆 주차장으로 안내합니다.",
            points: [
              "카운터 간판은 「バジェット・レンタカー」 — 안 보이면 공항 직원에게 이 글자를 보여 주세요",
              "영업 09:00~20:00 · 도착 17:30이라 시간은 넉넉합니다",
              "인수 예약 시각은 19:00 — 그 전에 도착해도 접수됩니다",
            ],
          },
          {
            no: "2",
            when: "카운터에서 접수하며",
            title: "서류 3가지 내고 55,800엔 확인",
            detail:
              "예약 확인을 말하고 준비물 3가지를 냅니다. 결제할 때 쿠폰을 쓰고 있다고 꼭 말하고, 화면의 금액이 55,800엔인지 확인합니다.",
            points: [
              "창구에 내는 3가지 — ① 여권 원본 ② 한국 운전면허증 + 국제운전면허증 ③ 주 운전자 명의 IC칩 신용카드",
              "예약 번호는 끝 4자리 ****QKI7 — 주 운전자 본인이 서면 됩니다",
              "기본 64,200엔에서 자란 쿠폰 8,400엔을 뺀 금액이 55,800엔입니다",
              "면책보상(CDW) + NOC까지 이미 들어 있어 추가 보험은 가입하지 않습니다 — 권해도 사양하세요",
              "결제는 주 운전자 명의 IC칩 신용카드로 (유니온페이 불가)",
            ],
            phrase: {
              jp: "クーポンを使っています",
              ko: "쿠폰을 사용하고 있습니다",
            },
            emphasis: { label: "현장 결제 금액", value: "55,800엔" },
          },
          {
            no: "3",
            when: "차를 받을 때",
            title: "차 둘러보며 사진 찍고 폰 내비 켜기",
            detail:
              "직원과 함께 차를 한 바퀴 돌며 긁힌 곳·찌그러진 곳을 휴대폰으로 찍어 둡니다. 길 안내는 폰 구글맵 내비게이션으로 하고, 짐이 다 들어가는지와 기름 종류를 확인한 뒤 출발합니다.",
            points: [
              "문·범퍼·휠의 흠집을 사진으로 남기면 반납할 때 문제가 생기지 않습니다",
              "길 안내는 폰 구글맵 내비게이션 — 이 대시보드의 '폰 구글맵 내비 시작' 버튼만 누르면 호텔·골프장까지 바로 안내합니다. 차량 내비 MAP코드 96 807 841*57는 보조로만 참고하세요",
              "휴대폰 거치대와 충전 케이블을 챙겨 대시보드를 차 안에서 보기 좋게 붙여 두세요",
              "3열 좌석을 접어 골프백 4개 + 캐리어 4개가 들어가는지 확인",
              "기름은 휘발유 레귤러(レギュラー · 빨간색 노즐) — 경유·하이오쿠 아닙니다",
              "ETC 카드는 지점 확인 중 — 없으면 일반 통행로에서 현금이나 카드로 내면 됩니다",
            ],
          },
          {
            no: "4",
            when: "3/26(금) 15:30까지",
            title: "만땅 주유하고 공항점에 반납",
            detail:
              "공항으로 오기 전 마지막 주유소에서 만땅을 넣고 영수증을 받습니다. 공항점에 차를 돌려주고 1층 출국 카운터로 가서 18:30 비행기를 탑니다.",
            points: [
              "주유는 '만땅(満タン)' — 영수증은 꼭 받아 카운터에 보여 주세요",
              "15:30까지 반납 — 늦으면 추가 요금이 붙습니다",
              "내리기 전에 좌석·트렁크에 잊은 물건이 없는지 확인",
              "반납 후 1층 출국 카운터로 — LJ386 18:30 출발, 16:30까지 체크인 권장",
            ],
          },
        ],
        cautions: [
          "이번 예약은 주 운전자 1명 기준입니다 — 다른 일행이 운전하려면 인수할 때 카운터에 그분 면허증을 내고 추가 운전자로 등록해야 합니다",
          "국제운전면허증은 1949년 제네바 협약 기준 · 한국 면허증 원본과 함께 있어야 합니다",
          "타이어는 노멀 타이어이고 체인 대여가 없습니다 — 3월 하순 눈이 오면 서행하세요",
          "주차·주유·통행료는 렌터카 요금에 포함되지 않습니다 (호텔 주차 1박 500엔 별도)",
          "사고·고장 시 지점 093-474-0543, 긴급은 경찰 110 · 구급 119",
        ],
        checkin: {
          title: "출발 전에 미리 하면 좋은 것 — 온라인 체크인(선택)",
          note:
            "버젯 온라인 체크인으로 미리 접수해 두면 카운터에서 기다리는 시간이 줄어듭니다. 자란을 통해 예약한 건은 출발 4일 전(2027-03-18)부터 열립니다(버젯 공식 사이트 예약은 20일 전부터). 인증 문자가 한국 번호라 오지 않을 수 있는데, 그때는 그냥 카운터에서 수속하시면 됩니다.",
          points: [
            "예약번호와 예약할 때 적은 휴대폰 번호로 로그인",
            "여권·면허증·신용카드를 손에 두고 진행",
            "안 되거나 헷갈리면 건너뛰세요 — 카운터 수속에 아무 문제 없습니다",
          ],
          url: "https://checkin.budgetrentacar.co.jp/checkin/login",
          urlLabel: "버젯 온라인 체크인 열기",
        },
        source:
          "버젯 렌터카 공식 지점 안내(북큐슈공항점 · 도착 로비 내 전용 카운터, 영업 09:00~20:00)와 온라인 체크인 안내, 자란 렌터카 2026-12-05 예약 확정 메일 기준입니다. 호텔 MAP코드는 호텔 루트인 유쿠하시 공식 안내 값입니다.",
      },
    },
    locations: YUKUHASHI_LOCATION_MAP,
    golf: {
      summary: "유쿠하시 인근 골프 4라운드 · 4인 · 현장 결제(신용·체크카드 가능)",
      tip: "3/23·3/24·3/26 예약 확정, 3/25 스오나다CC는 3월 티타임 오픈 대기입니다. 스오나다 그린피는 2월 평일 점심 포함 참고가로 비용 정산에 예상 금액(4인 JPY 39,200)을 넣었습니다. 예약번호는 끝 4자리만 표시합니다. 그린피는 3개 골프장 모두 현장 결제(신용·체크카드 가능)이며 VISA·Mastercard·JCB 등으로 낼 수 있습니다.",
      source:
        "자란 골프(じゃらんゴルフ) 2026-12-05 예약 확정 메일·마이페이지 기준입니다. 이동 거리·시간은 Google Maps 운전 경로(2026-12-05 조회) 추정치입니다.",
      rounds: [
        {
          date: "2027-03-23",
          course: "카츠야마고쇼CC",
          courseLocal: "勝山御所カントリークラブ",
          addressLocal: "〒824-0801 福岡県京都郡みやこ町勝山大久保4108",
          phone: "+81-930-32-3211",
          teeTime: "09:04",
          start: "OUT",
          plan: "4인 한정 · 점심 포함 · 셀프 18홀",
          planLocal: "◎【1組4名がお得！】みんな嬉しい昼食付！",
          pricePerPerson: "JPY 8,780",
          priceTotal: "4인 JPY 35,120 · 현장 결제(카드 가능)",
          payment: "현장 결제 · 신용·체크카드 가능 (VISA·Mastercard·JCB·AMEX·Diners)",
          bookingRef: "****4ebd",
          drive: "호텔에서 8.8km · 차 약 20분 (무료 일반도로)",
          cancellation:
            "웹 변경·취소는 플레이 전날 23:59까지 · 3일 전부터 취소료 플레이 요금 전액",
          notes: [
            "로커 JPY 330/인 별도",
            "4인 한정 플랜 — 당일 3명 이하로 줄면 통상 요금, 2명이면 1인 JPY 1,000 추가",
          ],
          mapQuery: "勝山御所カントリークラブ",
          status: "confirmed",
        },
        {
          date: "2027-03-24",
          course: "교토CC",
          courseLocal: "京都カントリー倶楽部",
          addressLocal: "〒824-0115 福岡県京都郡みやこ町光富95-1",
          phone: "+81-930-33-2511",
          teeTime: "09:00",
          start: "OUT",
          plan: "평일 · 점심 포함 · 2인 보증 · 할증 없음 · 페어웨이 카트 진입 가능",
          planLocal: "＜フェアウェイ乗入可＞【平日】【昼食付・2サム保証・割増なし】",
          pricePerPerson: "JPY 8,700",
          priceTotal: "4인 JPY 34,800 · 현장 결제(카드 가능)",
          payment: "현장 결제 · 신용·체크카드 가능 (VISA·Mastercard·JCB·AMEX 등)",
          bookingRef: "****4ec0",
          drive: "호텔에서 10.3km · 차 약 22분 (무료 일반도로)",
          cancellation:
            "웹 변경·취소는 플레이 전날 23:59까지 · 3일 전 JPY 4,000/팀, 당일 JPY 8,000/팀 (노쇼는 1인 요금 100%)",
          notes: [
            "일본어로 소통할 수 있는 사람 동반 필수 — 일본어 외 대응 스태프가 상주하지 않음",
            "여성 동반이 필요한 레이디스데이 상품이 아닌 평일 플랜으로 예약",
          ],
          mapQuery: "京都カントリー倶楽部 福岡県みやこ町",
          status: "confirmed",
        },
        {
          date: "2027-03-25",
          course: "스오나다CC",
          courseLocal: "周防灘カントリークラブ",
          addressLocal: "〒829-0314 福岡県築上郡築上町上ノ河内1649",
          phone: "+81-930-56-2511",
          teeTime: "오전",
          plan: "오전 라운드 예정 · 점심 포함 플랜으로 예약 예정",
          pricePerPerson: "약 JPY 9,800",
          priceTotal: "4인 예상 JPY 39,200 · 2월 평일 점심 포함 참고가 · 3월 미오픈",
          payment: "현장 결제 예정 · 신용·체크카드 가능 (VISA·Mastercard·JCB·Diners 등)",
          drive: "호텔에서 약 20km · 차 약 32~35분 (무료 일반도로 · 국도 10호선)",
          cancellation:
            "3월 티타임 미오픈 — 자란 골프에 12월 말~1월 초 오픈 예정 · 열리면 오전 티업으로 예약",
          notes: ["오픈 확인 후 티오프 시간·요금을 이 페이지에 반영합니다"],
          mapQuery: "周防灘カントリークラブ",
          status: "pending",
        },
        {
          date: "2027-03-26",
          course: "카츠야마고쇼CC",
          courseLocal: "勝山御所カントリークラブ",
          addressLocal: "〒824-0801 福岡県京都郡みやこ町勝山大久保4108",
          phone: "+81-930-32-3211",
          teeTime: "08:32",
          start: "IN",
          plan: "4인 한정 · 점심 포함 · 셀프 18홀",
          planLocal: "◎【1組4名がお得！】みんな嬉しい昼食付！",
          pricePerPerson: "JPY 8,780",
          priceTotal: "4인 JPY 35,120 · 현장 결제(카드 가능)",
          payment: "현장 결제 · 신용·체크카드 가능 (VISA·Mastercard·JCB·AMEX·Diners)",
          bookingRef: "****4ec5",
          drive:
            "호텔에서 8.8km · 차 약 20분 · 공항까지 약 25.6km · 약 40분 (무료 일반도로 · 통행료 없음)",
          cancellation:
            "웹 변경·취소는 플레이 전날 23:59까지 · 3일 전부터 취소료 플레이 요금 전액",
          notes: [
            "로커 JPY 330/인 별도",
            "15:30 렌터카 반납에 맞춘 가장 이른 티업 — 12:40 전후 종료 예상",
          ],
          mapQuery: "勝山御所カントリークラブ",
          status: "confirmed",
        },
      ],
      guide: {
        title: "일본 골프장 이용 안내 — 처음 가셔도 이 순서면 됩니다",
        intro:
          "캐디 없이 직접 돌는 셀프 코스입니다. 클럽하우스에서 로커 키(홀더)를 받아 짐을 넣고, 식당·자판기·프로숍 이용은 그 키 번호로 기록해 두었다가 라운드가 끝난 뒤 프런트에서 한 번에 정산합니다.",
        steps: [
          {
            no: "1",
            title: "접수 — 예약 확인과 로커 키 받기",
            detail:
              "프런트에 예약 확인을 말하고 로커 키(홀더)를 받습니다. 예약번호는 끝 4자리만 보여 주셔도 됩니다.",
          },
          {
            no: "2",
            title: "준비 — 골프백 보관과 카트",
            detail:
              "로커에 골프백을 넣고 카트에 실을 클럽·신발을 챙깁니다. 화장실과 탈의실 위치를 먼저 확인하세요.",
          },
          {
            no: "3",
            title: "라운드 — 캐디 없는 셀프",
            detail:
              "캐디가 없으니 카트를 직접 운전합니다. 교토CC는 페어웨이 안까지 카트로 들어갈 수 있어 걷는 거리가 적습니다.",
          },
          {
            no: "4",
            title: "점심·음료 — 로커 키로 기록",
            detail:
              "점심은 플랜에 포함입니다. 식당·자판기·프로숍에서 로커 키를 보여 주면 번호로 기록되어, 그 자리에서 돈을 내지 않아도 됩니다.",
          },
          {
            no: "5",
            title: "정산 — 라운드 후 프런트에서 한 번에",
            detail:
              "18홀을 마치면 로커 키를 돌려주고 그린피·음료 등을 한꺼번에 정산합니다. 카츠야마고쇼는 로커비 330엔이 따로 붙습니다.",
          },
          {
            no: "6",
            title: "이동 — 입구가 작으니 천천히",
            detail:
              "입구 표지판이 작은 편입니다. 내비에 골프장 이름을 넣고 도착한 뒤 천천히 입구를 찾으세요.",
          },
        ],
        cautions: [
          "카츠야마고쇼CC — 로커비 JPY 330/인이 따로 붙습니다. 정산할 때 함께 나옵니다.",
          "교토CC — 페어웨이 카트 진입 가능. 70대 일행에게 걷는 부담이 가장 적은 코스입니다.",
          "교토CC — 일본어로 소통할 수 있는 사람이 함께 있어야 합니다. 아래 일본어 카드를 활용하세요.",
          "그린피 3건 모두 현장 결제 — 3개 골프장 모두 VISA·Mastercard·JCB 등 카드 결제가 됩니다. 자판기·로커 같은 소액만 현금으로 준비하세요.",
        ],
      },
      phrases: [
        {
          jp: "予約の確認をお願いします",
          ko: "예약 확인 부탁드립니다",
          when: "호텔·골프장 프런트 접수",
        },
        {
          jp: "ロッカーを使いたいです",
          ko: "로커를 쓰고 싶습니다",
          when: "짐을 맡길 때",
        },
        {
          jp: "会計は後でまとめてお願いします",
          ko: "계산은 나중에 한꺼번에 부탁드립니다",
          when: "식당·자판기에서 로커 키로 기록할 때",
        },
        {
          jp: "精算をお願いします",
          ko: "정산 부탁드립니다",
          when: "라운드 후 프런트 결제",
        },
        {
          jp: "お手洗いはどこですか",
          ko: "화장실이 어디입니까",
          when: "클럽하우스·코스 안",
        },
        {
          jp: "お水をください",
          ko: "물 주세요",
          when: "식당·카트에서",
        },
        {
          jp: "韓国語ができる方はいらっしゃいますか",
          ko: "한국어 하시는 분 계십니까",
          when: "설명이 어려울 때",
        },
      ],
      morningTips: {
        title: "3월 하순 아침 티오프 준비",
        items: [
          "티오프 때(08:30~09:00)는 6~8℃ — 얇은 옷을 여러 겹 입고 바람막이를 꼭 챙기세요.",
          "맑은 날 낮에는 14~16℃까지 오릅니다 — 벗은 옷을 담을 가방을 하나 준비하세요.",
          "핫팩 2~3개와 골프 장갑 여분, 목을 덮는 옷이 있으면 좋습니다.",
          "라운드 후에는 호텔 루트-인 유쿠하시 대욕장에서 다리와 허리를 풀어 주세요.",
          "70대 일행 — 카트를 이용하고 중간중간 물과 휴식을 챙기며 무리하지 마세요.",
        ],
      },
    },
    walkingFood: {
      title: "호텔에서 걸어갈 만한 식당 7곳",
      summary:
        "돈까스 · 장어덮밥 · 이자카야 · 샤브샤브 · 가이세키 · 야키니쿠 — 모두 호텔에서 도보 1~10분입니다.",
      tips: [
        "저녁은 18:00~18:30에 시작하면 20:00 전후로 여유 있게 돌아올 수 있습니다.",
        "현금만 받는 집(돈까스 시게미츠)이 있으니 엔화를 넉넉히 준비하세요.",
        "우나기 치쿠에이·히토츠바키는 자리가 적어 하루 전 예약을 권합니다.",
        "이자카야는 호리고타츠(좌식) 개인실이 많습니다 — 무릎이 불편하면 테이블석을 요청하세요.",
        "3/22 도착일은 20:30 저녁이라 문 닫는 집이 많습니다 — 호텔 바로 앞 미야지(22:00까지)·와카미즈(23:00까지)가 안전합니다.",
      ],
      source:
        "2026-11-15 Google Maps·매장 정보 조회 기준입니다. 영업시간·휴무는 바뀔 수 있으니 방문 전에 확인하세요. 평점은 조회 시점 값입니다.",
      spots: [
        {
          id: "shigemitsu",
          name: "돈까스 시게미츠",
          nameLocal: "とんかつ しげみつ",
          cuisine: "돈까스 노포",
          walkLabel: "도보 2분",
          rating: "4.4",
          reviews: "214",
          hours: "12:00~13:00 · 18:00~21:00 (일요일은 18:00~21:00만)",
          closed: "수·목 휴무",
          openDuringStay: "3/23(화) · 3/26(금)",
          badges: ["현금만", "점심 40식 한정"],
          note: "40년 넘게 노부부가 운영하는 돈까스 노포. 점심은 하루 40식 한정이라 오픈 직후에 가세요.",
          addressLocal: "福岡県行橋市中央2-15-19",
          mapsUrl: "https://maps.google.com/?cid=4915597240336520448",
        },
        {
          id: "chikuei",
          name: "우나기 치쿠에이",
          nameLocal: "うなぎ 竹栄",
          cuisine: "장어덮밥 · 히츠마부시",
          walkLabel: "도보 10분 · 택시 3분",
          rating: "4.8",
          reviews: "34",
          hours: "11:00~15:00 · 17:00~21:00",
          closed: "화요일 휴무",
          openDuringStay: "3/22(월) · 3/24(수) · 3/25(목) · 3/26(금)",
          badges: ["예약 권장"],
          note: "아이치현산 장어 우나주·히츠마부시. 장어를 안 드시는 분을 위한 와규 히츠마부시도 있습니다.",
          addressLocal: "福岡県行橋市行事7-2-5",
          mapsUrl: "https://maps.google.com/?cid=5621201898004391982",
        },
        {
          id: "wakamizu",
          name: "와카미즈",
          nameLocal: "和食処 若水",
          cuisine: "해산물 · 사케 이자카야",
          walkLabel: "도보 2분",
          rating: "4.5",
          reviews: "92",
          hours: "17:30~23:00",
          closed: "일요일 휴무",
          openDuringStay: "체류 중 매일 (3/22~3/26)",
          badges: ["개인실"],
          note: "제철 사시미·금태 소금구이·차완무시가 호평인 일식 이자카야. 개인실이 있어 조용히 한잔하기 좋습니다.",
          addressLocal: "福岡県行橋市中央3-2-22",
          mapsUrl: "https://maps.google.com/?cid=1445369790026002781",
        },
        {
          id: "miyaji",
          name: "미야지 유쿠하시점",
          nameLocal: "地頭鶏専門居酒屋 みやぢ",
          cuisine: "닭요리 · 이자카야",
          walkLabel: "도보 1~2분",
          rating: "4.2",
          reviews: "47",
          hours: "18:00~22:00 (일요일 ~21:00)",
          closed: "없음 (연중무휴)",
          openDuringStay: "체류 중 매일 (3/22~3/26)",
          badges: ["호텔 바로 앞"],
          note: "미야자키 토종닭 숯불구이와 치킨난반. 호텔 바로 앞이라 늦게까지 드시고 들어오기 좋습니다.",
          addressLocal: "福岡県行橋市中央3-2-7",
          mapsUrl: "https://maps.google.com/?cid=260081678227626850",
        },
        {
          id: "hanatare",
          name: "에가오야 하나타레",
          nameLocal: "笑顔やハナタレ",
          cuisine: "돼지고기 샤브샤브 · 이자카야",
          walkLabel: "도보 3분",
          rating: "4.0",
          reviews: "82",
          hours: "18:00~23:00",
          closed: "부정기 휴무",
          openDuringStay: "방문 전 확인",
          badges: ["개인실 · 호리고타츠", "샤브샤브 코스"],
          note: "돼지고기 샤브샤브 코스와 야키토리. 다리를 내려앉는 호리고타츠 개인실이 있습니다.",
          addressLocal: "福岡県行橋市大橋3-5-4 2F",
          mapsUrl: "https://maps.google.com/?cid=6630829868722567211",
        },
        {
          id: "hitotsubaki",
          name: "히토츠바키 유쿠하시점",
          nameLocal: "一椿 行橋店",
          cuisine: "가이세키 · 복어 · 일식 정식",
          walkLabel: "도보 2분",
          rating: "4.0",
          reviews: "145",
          hours: "11:30~14:30 · 17:00~21:30",
          closed: "월·화 휴무",
          openDuringStay: "3/24(수) · 3/25(목) · 3/26(금)",
          badges: ["전석 금연", "개인실"],
          note: "점심 정식부터 저녁 가이세키·복어 코스까지. 하루쯤 근사하게 드시기 좋습니다.",
          addressLocal: "福岡県行橋市神田町2-21",
          mapsUrl: "https://maps.google.com/?cid=18151890058258668423",
        },
        {
          id: "toraya",
          name: "TORAYA (토라야)",
          nameLocal: "焼肉 TORAYA",
          cuisine: "미야자키규 야키니쿠",
          walkLabel: "도보 7분",
          rating: "4.1",
          hours: "점심·저녁 영업 (시간 미확인)",
          closed: "화요일 휴무",
          openDuringStay: "3/22(월) · 3/24(수) · 3/25(목) · 3/26(금)",
          badges: ["고기 요리 대안"],
          note: "미야자키규 야키니쿠. 유쿠하시에 스키야키 전문점이 없어 고기 요리 대안으로 좋습니다.",
          addressLocal: "福岡県行橋市西宮市4-1-1",
          mapsUrl: "https://maps.google.com/?cid=2361278253270568200",
        },
      ],
    },
    atm: {
      title: "엔화 현금 — 토스 체크카드로 수수료 없이 뽑기",
      summary:
        "세븐일레븐 안의 세븐은행(Seven Bank) ATM만 쓰면 됩니다. 한국어 화면이 나오고 1회 10만 엔까지 뽑을 수 있습니다. 출국 전에 토스 앱에서 외화통장과 결제계좌만 맞춰 두면 토스 수수료가 붙지 않습니다.",
      rule: {
        title: "ATM은 세븐일레븐 안 '세븐은행 ATM'만 쓰세요",
        detail: "한국어 화면 · 1회 최대 10만 엔 · 카드를 넣은 뒤 언어를 고릅니다",
      },
      recommended: {
        title: "이 ATM을 쓰세요",
        points: [
          "세븐일레븐 매장 안의 'Seven Bank(セブン銀行)' ATM",
          "화면과 영수증을 한국어로 볼 수 있습니다",
          "해외 발행 카드 1회 인출 한도 10만 엔 (마그네틱 카드는 3만 엔)",
          "공항 1층과 유쿠하시 시내 세븐일레븐에 있습니다",
        ],
      },
      avoid: {
        title: "이 ATM은 피하세요",
        points: [
          "이온(AEON) ATM — 2026-12-16부터 해외 카드 건당 880엔 기기 수수료",
          "로손·패밀리마트 ATM — 기기 수수료가 붙을 수 있습니다",
          "현지 ATM 기기 수수료는 토스 수수료 면제와 별개로 나갑니다",
        ],
      },
      cashPlan: {
        title: "얼마를 뽑을까? — 현금 준비 금액",
        intro:
          "저녁 식사까지 현금만 쓴다고 가정한 금액입니다. 아래 두 경우 중 하나를 고르세요.",
        options: [
          {
            id: "meals",
            label: "경우 1",
            headline: "식사·간식만 현금으로",
            perPerson: "1인 약 JPY 25,000~30,000",
            groupTotal: "4인 합계 약 JPY 100,000~120,000",
            assumption: "렌터카·골프·숙박세·주차는 카드로 결제할 때",
            items: [
              "저녁 4회 — 이자카야·야키니쿠·장어 등 1끼 4,000엔 전후 = 약 16,000~20,000엔",
              "간식·자판기·소액 예비(아침은 호텔 무료 뷔페) = 약 8,000~10,000엔",
            ],
          },
          {
            id: "all-cash",
            label: "경우 2",
            headline: "현장 결제분을 전부 현금으로",
            perPerson: "1인 약 JPY 76,000~81,000",
            groupTotal: "4인 합계 약 JPY 305,000~325,000",
            assumption:
              "렌터카·골프·숙박세·주차 205,240엔을 모두 현금으로 낸다고 가정 (실제 렌터카는 카드 결제 조건)",
            items: [
              "현장 결제 7건 205,240엔 중 1인 51,310엔 — 렌터카 13,950 + 숙박세 800 + 주차 500 + 골프 36,060",
              "골프 로커비 660엔(카츠야마고쇼 2회 × 330엔) 포함",
              "저녁·간식·예비 = 약 25,000~30,000엔 (아침은 호텔 무료)",
            ],
            emphasis: true,
          },
        ],
        tip:
          "공항 세븐일레븐에서 1인당 필요한 만큼 한 번에 뽑으세요. 세븐은행 ATM은 1회 10만 엔까지, 토스 월 US$700 면제 한도 안이면 1인 1회 인출로 끝납니다. 4명이 각자 자기 카드로 뽑으면 면제 한도도 각자 적용됩니다.",
        cardNote:
          "3개 골프장과 숙박세·주차·렌터카 모두 카드 결제가 됩니다(자판기 등 소액만 현금 필요). 그래서 보통은 경우 1(1인 3만 엔)이면 충분합니다.",
        carNote:
          "렌터카 결제 JPY 55,800은 현장 카드 결제입니다 — 주 운전자 명의 IC칩 신용카드가 필요하고 현금으로 대체할 수 없습니다.",
      },
      toss: {
        title: "토스 체크카드, 언제까지 무료인가요?",
        limit: "월 5회 · 누적 US$700까지",
        points: [
          "매월 1일에 다시 채워집니다 — 5회 또는 누적 700달러까지 토스 수수료(1% + US$3) 면제",
          "횟수를 아끼려면 공항에서 한 번에 넉넉히 뽑으세요 — 1회 10만 엔까지 가능",
          "필요 금액은 위 '얼마를 뽑을까' 참고 — 식사만이면 1인 3만 엔, 현장 결제분까지 현금이면 1인 8만 엔 안팎",
          "부족하면 호텔 도보 4분 세븐일레븐에서 더 뽑으면 됩니다",
        ],
        setupTitle: "출국 전 토스 앱에서 이 3가지만",
        setup: [
          {
            no: "1",
            title: "외화통장 만들고 엔화 환전",
            detail:
              "토스 앱 → 전체 → 외화 → '토스뱅크 외화통장' 개설. 미리 엔화(JPY)를 환전해 둡니다.",
          },
          {
            no: "2",
            title: "체크카드 결제계좌를 외화통장으로",
            detail:
              "토스 앱 → 카드 → 체크카드 관리 → 해외 결제계좌를 '외화통장'으로 연결. 원화통장만 연결돼 있으면 인출액의 1% + US$3가 붙습니다.",
          },
          {
            no: "3",
            title: "해외 결제·출금 차단 꺼 두기",
            detail:
              "카드 관리에서 '해외 결제 차단'과 '해외 ATM 출금 차단'이 꺼져(OFF) 있는지 확인합니다. 차단돼 있으면 ATM에서 카드가 거절됩니다.",
          },
        ],
      },
      screen: {
        title: "ATM 화면 순서 — 이대로만 누르세요",
        intro:
          "첫 화면이 일본어여도 당황하지 마세요. 카드를 넣으면 언어 선택 화면이 나옵니다.",
        steps: [
          {
            no: "1",
            title: "카드를 넣는다",
            detail: "카드 방향은 ATM 그림을 보고 그대로 넣습니다.",
          },
          {
            no: "2",
            title: "'한국어'를 누른다",
            detail: "화면 오른쪽 아래 한국어 버튼. 영수증도 한국어로 나옵니다.",
          },
          {
            no: "3",
            title: "'인출'을 누른다",
            detail: "계좌 종류를 물으면 '보통예금'을 고릅니다.",
          },
          {
            no: "4",
            title: "비밀번호 4자리",
            detail: "토스 체크카드 비밀번호를 누릅니다.",
          },
          {
            no: "5",
            title: "금액을 고른다",
            detail: "한 번에 10만 엔까지. 필요한 만큼 넉넉히 뽑습니다.",
          },
          {
            no: "6",
            title: "청구 통화는 '엔화(JPY)'",
            detail:
              "'원화(KRW)'를 고르면 현지 환율이 붙어 손해입니다. 반드시 '일본 엔'을 고릅니다.",
          },
        ],
        warning:
          "마지막 화면에서 '원화'를 고르면 환율 손해가 생깁니다 — '엔화(JPY)'를 고르세요.",
      },
      locationsTitle: "세븐일레븐 ATM 위치 3곳",
      locations: [
        {
          id: "kkj",
          name: "기타큐슈공항 1층 세븐일레븐",
          nameLocal: "セブン-イレブン 北九州空港店",
          address: "기타큐슈공항 터미널 1층 도착 로비",
          hours: "05:15~24:00",
          access: "입국장을 나오면 바로 1층 · 렌터카 카운터 전",
          note: "도착 직후(17:30경) 렌터카를 타기 전에 여기서 한 번에 뽑으세요. 세븐은행 ATM 1대가 터미널 개관 시간(05:15~24:00)에 맞춰 운영합니다.",
          mapsUrl: "https://maps.google.com/?cid=7807247063042319566",
          officialUrl: "https://location.sevenbank.co.jp/sevenbank/spot/detail?code=0000004897",
          atmCount: "1대",
          primary: true,
        },
        {
          id: "miyaichimachi",
          name: "세븐일레븐 유쿠하시 미야이치마치점",
          nameLocal: "セブンイレブン 行橋宮市町店",
          address: "4-18 Miyaichimachi, Yukuhashi (〒824-0008 福岡県行橋市宮市町4-18)",
          hours: "24시간",
          access: "호텔에서 도보 약 4분",
          note: "세븐은행 ATM 1대가 설치된 24시간 매장입니다. 호텔에서 가장 가까워 저녁·아침에 들르기 좋고, 늦은 시간에도 인출할 수 있습니다.",
          mapsUrl: "https://maps.google.com/?cid=17943998931911723530",
          officialUrl: "https://location.sevenbank.co.jp/sevenbank/spot/detail?code=0000011610",
          atmCount: "1대",
        },
        {
          id: "nishimiyaichi",
          name: "세븐일레븐 유쿠하시 니시미야이치점",
          nameLocal: "セブンイレブン 行橋西宮市店",
          address: "2-chōme-20-12 Nishimiyaichi, Yukuhashi (〒824-0031 福岡県行橋市西宮市2-20-12)",
          hours: "24시간",
          access: "역 방면 도보 약 5분",
          note: "세븐은행 ATM 1대가 설치된 24시간 매장입니다. 역 서쪽 출구 쪽이라 저녁 식사하러 역 앞에 나갔다가 들르기 좋습니다.",
          mapsUrl: "https://maps.google.com/?cid=6538609948773943052",
          officialUrl: "https://location.sevenbank.co.jp/sevenbank/spot/detail?code=0000018738",
          atmCount: "1대",
        },
      ],
      source:
        "세븐은행 공식 안내(해외 발행 카드 1회 10만 엔·한국어 화면·점포별 ATM 설치 대수), 이온은행 수수료 공지(2026-12-16부터 건당 880엔), 토스뱅크 체크카드 혜택 안내(2026-08-11 기준), 2026-12-05 Google Maps 영업시간을 확인해 정리했습니다. 영업시간은 바뀔 수 있으니 출발 전에 다시 확인하세요.",
    },
    costs: {
      prepaid: [
        {
          label: "항공 (진에어 LJ385/LJ386 · 4인)",
          amount: "1,320,800원",
          note: "할인코드 -12,000원 적용 · ****2900",
        },
        {
          label: "호텔 루트인 유쿠하시 4박 4실",
          amount: "960,000원",
          note: "****5443 · 조식 포함 · 현장 숙박세 별도",
        },
      ],
      onsite: [
        {
          label: "버젯 렌터카 (면책·NOC 풀커버)",
          amount: "JPY 55,800",
          note: "약 458,118원 · 64,200엔에서 쿠폰 8,400엔 할인 · ****QKI7",
        },
        {
          label: "호텔 숙박세",
          amount: "JPY 3,200",
          note: "약 26,272원 · 1인 1박 200엔",
        },
        {
          label: "호텔 주차 (1대 4박)",
          amount: "JPY 2,000",
          note: "약 16,400원 · 1박 500엔",
        },
        {
          label: "골프 3/23 카츠야마고쇼CC (4인)",
          amount: "JPY 35,120",
          note: "1인 8,780엔 · 점심 포함 · ****4ebd",
        },
        {
          label: "골프 3/24 교토CC (4인)",
          amount: "JPY 34,800",
          note: "1인 8,700엔 · 점심 포함 · ****4ec0",
        },
        {
          label: "골프 3/25 스오나다CC (4인 예상)",
          amount: "JPY 39,200",
          note: "1인 약 9,800엔 · 점심 포함 2월 평일 기준 · 오픈 대기 (예상)",
        },
        {
          label: "골프 3/26 카츠야마고쇼CC (4인)",
          amount: "JPY 35,120",
          note: "1인 8,780엔 · 점심 포함 · ****4ec5",
        },
      ],
      prepaidTotal: "2,280,800원",
      prepaidPerPerson: "570,200원",
      prepaidNote:
        "렌터카는 트립닷컴 닛산 예약(****3444·선결제 159,965원)을 전액 무료 취소하고 버젯으로 다시 예약했습니다. 정산해 둔 입금액 2,440,800원 중 렌터카 160,000원은 환불되어 현장 결제분으로 바뀌었습니다.",
      onsiteTotal: "약 1,685,020원 (JPY 205,240)",
      grandTotal: "약 3,965,820원",
      perPerson: "약 991,455원",
      onsiteNote:
        "렌터카·숙박세·주차·골프 4회 그린피 205,240엔은 현장에서 신용·체크카드로 결제할 수 있습니다. 3/25 스오나다CC는 3월 티타임 미오픈이라 2월 평일 점심 포함 참고가(1인 약 9,800엔)를 예상으로 넣었고, 요금이 열리면 확정 금액으로 바꿉니다. 자판기 등 소액만 현금으로 준비하세요.",
      excluded: [
        "골프 로커비 JPY 330/인·회 (카츠야마고쇼 2회)",
        "주유비",
        "ETC 고속도로 통행료",
        "식비",
      ],
      source:
        "트립닷컴 2026-12-04 확정 메일·취소 메일, 자란 렌터카 2026-12-05 버젯 예약 확정(****QKI7), 자란 골프 2026-12-05 예약 확정, 호텔 루트인 유쿠하시 공식 안내 기준입니다. 사전 결제는 정산 합의 금액(항공 1,320,800 + 호텔 960,000)으로 표기했고, 버젯 렌터카는 64,200엔에서 8,400엔 쿠폰을 적용한 55,800엔 전액 현장 결제입니다. 3/25 스오나다CC는 3월분 미오픈이라 2월 평일 점심 포함 참고가(1인 약 9,800엔 · 4인 39,200엔)를 예상으로 더했고, 오픈되면 확정 금액으로 바꿉니다. 엔화 결제분의 원화는 1 JPY ≈ 8.21원으로 환산한 추정치라 환율에 따라 달라집니다.",
    },
  },
];

export function getTrip(slug: string): Trip | undefined {
  return trips.find((trip) => trip.slug === slug);
}

export function getUpcomingTrip(): Trip | undefined {
  const today = kstTodayIso();
  return trips
    .filter(
      (trip) =>
        (trip.status === "upcoming" || trip.status === "active") &&
        !(trip.endDate && trip.endDate < today),
    )
    .sort((a, b) => a.startDate.localeCompare(b.startDate))[0];
}
