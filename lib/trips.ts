export type TripStatus = "upcoming" | "active" | "completed";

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
};

export type PlaceRole = "hotel" | "partner" | "airport" | "station" | "food";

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

export type TimelineKind = "travel" | "meeting" | "meal" | "rest" | "buffer";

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
  items: TimelineItem[];
};

export type ChecklistCategory = "서류" | "장비" | "건강" | "업무";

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

export type Trip = {
  slug: string;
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
  running?: RunningPlan;
};

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export function formatKoreanDate(iso: string): string {
  const d = new Date(`${iso}T00:00:00+09:00`);
  return `${d.getMonth() + 1}월 ${d.getDate()}일 (${WEEKDAYS[d.getDay()]})`;
}

export function formatRange(start: string, end?: string): string {
  if (!end) return `${formatKoreanDate(start)} ~ 귀국일 미정`;
  return `${formatKoreanDate(start)} ~ ${formatKoreanDate(end)}`;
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
      {
        role: "food",
        name: "Le Chinois · Duleli",
        distance: "호텔 3층",
        note: "장쑤·광둥 요리 · 프라이빗룸 23실 — 첫날 저녁이나 고객사 접대 자리에 가장 무난",
        mapQuery: "Le Chinois Duleli Pullman Wuxi New Lake",
      },
      {
        role: "food",
        name: "Linghu Grant Restaurant",
        addressLocal: "菱湖大道 和风路 101号",
        distance: "차 3분 · 약 1km",
        note: "소프트웨어파크 쪽 깔끔한 중식당 — 점심 미팅 장소로도 좋음",
        mapQuery: "Linghu Grant Restaurant Wuxi",
      },
      {
        role: "food",
        name: "광지 교자",
        nameLocal: "匡记饺子 新区店",
        distance: "도보 10분대 · 약 700m",
        note: "만두·면으로 가볍게 한 끼 — 도착일 저녁 후보",
        mapQuery: "匡记饺子 新区店 无锡",
      },
      {
        role: "food",
        name: "Master Xiong Lobster",
        addressLocal: "净慧东路 1-9号",
        distance: "도보 8~10분 · 약 600m",
        note: "저녁에 마라롱샤·꼬치에 맥주 한잔",
        mapQuery: "净慧东路 1-9号 无锡",
      },
      {
        role: "food",
        name: "희성원",
        nameLocal: "熙盛源",
        address: "84 Jian Kang Lu, Chongan District, Wuxi",
        distance: "시내권 · 택시 20분",
        note: "우시 명물 샤오룽바오·완탕 노포 · 09:00~22:00",
        mapQuery: "熙盛源 无锡 健康路",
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
          "호텔 3층 Le Chinois·Duleli — 장쑤·광둥 요리, 프라이빗룸 23실",
          "도보 10분 광지 교자(匡记饺子 新区店) — 만두·면 가성비",
          "도보 8~10분 Master Xiong Lobster(净慧东路 1-9号) — 마라롱샤·꼬치",
          "차 3분 Linghu Grant Restaurant(菱湖大道 和风路 101号) — 깔끔한 중식",
          "시내 희성원(熙盛源) — 샤오룽바오·완탕 노포, 09:00~22:00",
          "신후로·신후난제 일대에 마라 훠궈(家香城门口重庆火锅)·양갈비 전골(春伟羊蝎子火锅) 밀집",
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
        "호텔 문 앞에서 바로 10km를 채우는 순환 코스부터, 디디로 5분~10분 이동해 타이후 호수변 트랙을 도는 코스까지 5곳. 모두 평지 위주이고 새벽에 인적이 적습니다.",
      tips: [
        "새벽 05:30~06:30은 6~8℃ — 장갑·압은 바람막이, 일출 전이라 밝은 색이나 반사 조끼 권장",
        "호텔 피트니스(트레드밀)와 7층 실내 25m 수영장 — 비 오는 날 대체 운동",
        "귀국일 12/02은 07:40 비행기 — 10km는 11/30·12/01 아침에",
        "코스 ②~④는 디디 이동(5~10분) — 새벽에는 호출이 늦을 수 있어 15분 여유",
        "12/02은 이슬비 40% — 트랙이 젖어 있으면 ①·⑤나 트레드밀",
        "지도 경로는 좌표 기준 대략적인 선 — 현장 표지와 지도 앱(고덕지도)으로 확인",
      ],
      courses: [
        {
          id: "eco-park",
          label: "①",
          name: "신우구 생태공원 · 커옌루 수변",
          nameLocal: "新吴区生态公园",
          color: "#0f9d6b",
          distance: "순환 2.6km × 4바퀴 = 10.3km",
          access: "호텔에서 도보 0m (남문 앞)",
          note: "호텔 남문 앞 생태공원에서 북쪽 科研路 수변·메타세쿼이아 산책로를 도는 순환 코스. 신호등·인적이 적어 새벽 러닝에 가장 안전합니다.",
          closed: true,
          legs: [
            {
              km: 0.0,
              title: "호텔 남문 출발",
              detail: "풀만 우시 뉴 레이크 정문 앞 — 1층 로비에서 스트레칭",
            },
            {
              km: 0.4,
              title: "생태공원 진입 · 수변 산책로 합류",
              detail: "신호등 없는 공원 진입로",
            },
            {
              km: 1.3,
              title: "북쪽 科研路 수변·메타세쿼이아 구간",
              detail: "왕복 2차선 폭 산책로, 가로등 밝음",
            },
            {
              km: 2.0,
              title: "남쪽으로 돌아 호텔 방향",
              detail: "작은 목교에서 +4m 기복",
            },
            {
              km: 2.6,
              title: "1바퀴 완료 → 같은 방향 4바퀴",
              detail: "10.3km · 남문 복귀",
            },
          ],
          elevation: [
            4.3, 4.5, 4.9, 5.4, 6.1, 6.8, 7.4, 7.8, 8.0, 7.8,
            7.4, 6.8, 6.1, 5.4, 4.9, 4.5, 4.3, 4.1, 4.1, 4.0,
            4.0, 4.0, 4.0, 4.0, 4.1, 4.1, 4.3, 4.5, 4.9, 5.4,
            6.1, 6.8, 7.4, 7.8, 8.0, 7.8, 7.4, 6.8, 6.1, 5.4,
            4.9, 4.5, 4.3, 4.1, 4.1, 4.0, 4.0, 4.0, 4.0, 4.0,
            4.1, 4.1, 4.3, 4.5, 4.9, 5.4, 6.1, 6.8, 7.4, 7.8,
            8.0, 7.8, 7.4, 6.8, 6.1, 5.4, 4.9, 4.5, 4.3, 4.1,
            4.1, 4.0, 4.0, 4.0, 4.0, 4.0, 4.1, 4.1, 4.3, 4.5,
            4.9, 5.4, 6.1, 6.8, 7.4, 7.8, 8.0, 7.8, 7.4, 6.8,
            6.1, 5.4, 4.9, 4.5, 4.3, 4.1, 4.1, 4.0, 4.0, 4.0,
            4.0,
          ],
          elevationGain: 16,
          elevationMin: 4.0,
          elevationMax: 8.0,
          route: [
            [31.4883, 120.3612],
            [31.4879, 120.3652],
            [31.4905, 120.3668],
            [31.4932, 120.3664],
            [31.495, 120.365],
            [31.4951, 120.3612],
            [31.4934, 120.3589],
            [31.4908, 120.3584],
            [31.4883, 120.3612],
          ],
        },
        {
          id: "gonghuwan",
          label: "②",
          name: "공후완 습지공원 · 마라톤 레인보우 트랙",
          nameLocal: "贡湖湾湿地公园",
          color: "#0b7fc4",
          distance: "3km 레인보우 트랙 · 호수 산책로 10km",
          access: "호텔 서남쪽 4.8km · 디디 10분",
          note: "타이후 호수변 3km 전용 레인보우 트랙과 10km 호수 산책로. 트랙 3바퀴 + 연결 구간으로 10km를 맞추기 좋습니다.",
          closed: true,
          legs: [
            {
              km: 0.0,
              title: "디디 하차 · 공후완 습지공원 입구",
              detail: "호텔에서 4.8km, 디디 10분",
            },
            {
              km: 0.4,
              title: "레인보우 트랙 진입",
              detail: "타이후 호수변 3km 전용 트랙",
            },
            {
              km: 1.5,
              title: "동쪽 회랑교 통과",
              detail: "호수 위 회랑교에서 +5m",
            },
            {
              km: 2.6,
              title: "서쪽 끝 반환점",
              detail: "트랙 반대편 끝",
            },
            {
              km: 3.1,
              title: "1바퀴 완료 → 3바퀴 + 연결 구간",
              detail: "10km · 입구 복귀",
            },
          ],
          elevation: [
            3.2, 3.2, 3.3, 3.3, 3.5, 3.6, 3.9, 4.2, 4.7, 5.3,
            5.9, 6.6, 7.2, 7.7, 8.1, 8.2, 8.1, 7.7, 7.2, 6.6,
            5.9, 5.3, 4.7, 4.2, 3.9, 3.6, 3.5, 3.3, 3.3, 3.2,
            3.2, 3.2, 3.2, 3.3, 3.3, 3.5, 3.6, 3.9, 4.2, 4.7,
            5.3, 5.9, 6.6, 7.2, 7.7, 8.1, 8.2, 8.1, 7.7, 7.2,
            6.6, 5.9, 5.3, 4.7, 4.2, 3.9, 3.6, 3.5, 3.3, 3.3,
            3.2, 3.2, 3.2, 3.2, 3.3, 3.3, 3.5, 3.6, 3.9, 4.2,
            4.7, 5.3, 5.9, 6.6, 7.2, 7.7, 8.1, 8.2, 8.1, 7.7,
            7.2, 6.6, 5.9, 5.3, 4.7, 4.2, 3.9, 3.6, 3.5, 3.3,
            3.3, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2,
            3.2,
          ],
          elevationGain: 15,
          elevationMin: 3.2,
          elevationMax: 8.2,
          route: [
            [31.456, 120.3215],
            [31.4552, 120.3242],
            [31.4546, 120.3268],
            [31.4542, 120.3294],
            [31.454, 120.332],
            [31.4544, 120.3346],
            [31.4556, 120.3364],
            [31.457, 120.3356],
            [31.4572, 120.333],
            [31.4574, 120.3304],
            [31.4576, 120.3278],
            [31.4578, 120.3252],
            [31.4574, 120.3228],
            [31.456, 120.3215],
          ],
        },
        {
          id: "shangxianhe",
          label: "③",
          name: "상셴허 습지공원 · 야광 스마트 트랙",
          nameLocal: "尚贤河湿地公园",
          color: "#7c3aed",
          distance: "야광 트랙 4.5km(너비 5m) · 순환 12km",
          access: "호텔 서쪽 4.5km · 和风路 직진",
          note: "밤에도 야광으로 표시되는 24시간 개방 스마트 트랙. 12km 순환 루프가 있어 10km를 한 바퀴에 가깝게 돌 수 있습니다.",
          closed: true,
          legs: [
            {
              km: 0.0,
              title: "호텔 출발 · 和风路 직진",
              detail: "차 8분 또는 4.5km 조깅 진입",
            },
            {
              km: 0.6,
              title: "상셴허 습지공원 입구",
              detail: "24시간 개방",
            },
            {
              km: 1.4,
              title: "야광 스마트 트랙 진입",
              detail: "너비 5m · 야간 야광 표시",
            },
            {
              km: 2.2,
              title: "습지 보드워크 구간",
              detail: "약 +3.5m 완만한 기복",
            },
            {
              km: 4.5,
              title: "1바퀴 완료 → 2바퀴 + 1km",
              detail: "10km · 12km 순환 루프의 일부",
            },
          ],
          elevation: [
            5.0, 5.0, 5.0, 5.0, 5.0, 5.1, 5.1, 5.2, 5.2, 5.3,
            5.5, 5.7, 5.9, 6.1, 6.4, 6.8, 7.1, 7.5, 7.8, 8.1,
            8.3, 8.5, 8.5, 8.5, 8.3, 8.1, 7.8, 7.5, 7.1, 6.8,
            6.4, 6.1, 5.9, 5.7, 5.5, 5.3, 5.2, 5.2, 5.1, 5.1,
            5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0,
            5.0, 5.0, 5.0, 5.1, 5.1, 5.2, 5.2, 5.3, 5.5, 5.7,
            5.9, 6.1, 6.4, 6.8, 7.1, 7.5, 7.8, 8.1, 8.3, 8.5,
            8.5, 8.5, 8.3, 8.1, 7.8, 7.5, 7.1, 6.8, 6.4, 6.1,
            5.9, 5.7, 5.5, 5.3, 5.2, 5.2, 5.1, 5.1, 5.0, 5.0,
            5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0,
            5.0,
          ],
          elevationGain: 7,
          elevationMin: 5.0,
          elevationMax: 8.5,
          route: [
            [31.4688, 120.3219],
            [31.472, 120.32096],
            [31.47434, 120.3184],
            [31.4752, 120.3149],
            [31.47434, 120.3114],
            [31.472, 120.30884],
            [31.4688, 120.3079],
            [31.4656, 120.30884],
            [31.46326, 120.3114],
            [31.4624, 120.3149],
            [31.46326, 120.3184],
            [31.4656, 120.32096],
            [31.4688, 120.3219],
          ],
        },
        {
          id: "daxigang",
          label: "④",
          name: "따시강 습지공원 · 타이후 수변 컬러 트랙",
          nameLocal: "大溪港湿地公园",
          color: "#b06a12",
          distance: "수변 컬러 트랙 왕복 10km",
          access: "호텔 남쪽 3.4km · 디디 8분",
          note: "타이후 너머로 해가 뜨는 수변 컬러 트랙. 일출 06:37에 맞춰 나가면 새벽 러닝과 일출을 같이 볼 수 있습니다.",
          closed: true,
          legs: [
            {
              km: 0.0,
              title: "디디 하차 · 따시강 습지공원 입구",
              detail: "호텔에서 3.4km, 디디 8분",
            },
            {
              km: 1.0,
              title: "수변 컬러 트랙 진입 · 육교 통과",
              detail: "육교에서 +5.5m",
            },
            {
              km: 3.0,
              title: "동쪽 조망 구간",
              detail: "타이후 방면 개방감",
            },
            {
              km: 5.0,
              title: "반환점 · 일출 조망 포인트",
              detail: "일출 06:37",
            },
            {
              km: 10.0,
              title: "입구 복귀",
              detail: "왕복 10km 완료",
            },
          ],
          elevation: [
            3.9, 4.1, 4.5, 5.0, 5.7, 6.4, 7.1, 7.8, 8.4, 8.8,
            8.9, 8.8, 8.4, 7.8, 7.1, 6.4, 5.7, 5.0, 4.5, 4.1,
            3.9, 3.7, 3.6, 3.5, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4,
            3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4,
            3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4,
            3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4,
            3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4,
            3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.4, 3.5, 3.6, 3.7,
            3.9, 4.1, 4.5, 5.0, 5.7, 6.4, 7.1, 7.8, 8.4, 8.8,
            8.9, 8.8, 8.4, 7.8, 7.1, 6.4, 5.7, 5.0, 4.5, 4.1,
            3.9,
          ],
          elevationGain: 10,
          elevationMin: 3.4,
          elevationMax: 8.9,
          route: [
            [31.466, 120.3812],
            [31.4684, 120.3805],
            [31.47016, 120.3786],
            [31.4708, 120.376],
            [31.47016, 120.3734],
            [31.4684, 120.3715],
            [31.466, 120.3708],
            [31.4636, 120.3715],
            [31.46184, 120.3734],
            [31.4612, 120.376],
            [31.46184, 120.3786],
            [31.4636, 120.3805],
            [31.466, 120.3812],
          ],
        },
        {
          id: "wanhuayuan",
          label: "⑤",
          name: "완화위안 · 전중공원 도심 순환",
          nameLocal: "万花苑 · 震中公园",
          color: "#d92d52",
          distance: "공원 루프 약 1.9km × 5바퀴",
          access: "호텔 서남쪽 1.8km · 조깅으로 바로 연결",
          note: "호텔에서 워밍업삼아 달려 나가 바로 돌 수 있는 평지 공원 루프. 짐 정리나 미팅 전 짧은 10km에 적합합니다.",
          closed: true,
          legs: [
            {
              km: 0.0,
              title: "호텔 출발",
              detail: "남쪽으로 1.8km 워밍업 조깅",
            },
            {
              km: 1.8,
              title: "완화위안 · 전중공원 진입",
              detail: "평지 공원 루프",
            },
            {
              km: 2.1,
              title: "공원 육교 통과",
              detail: "약 +4m, 5바퀴 반복",
            },
            {
              km: 3.7,
              title: "1바퀴 완료 → 5바퀴",
              detail: "9.5km",
            },
            {
              km: 10.0,
              title: "호텔 복귀",
              detail: "짐 정리·미팅 전 짧은 10km",
            },
          ],
          elevation: [
            8.5, 9.0, 9.6, 10.4, 11.2, 11.8, 12.0, 11.8, 11.2, 10.4,
            9.6, 9.0, 8.5, 8.3, 8.1, 8.1, 8.1, 8.1, 8.3, 8.5,
            9.0, 9.6, 10.4, 11.2, 11.8, 12.0, 11.8, 11.2, 10.4, 9.6,
            9.0, 8.5, 8.3, 8.1, 8.1, 8.1, 8.1, 8.3, 8.5, 9.0,
            9.6, 10.4, 11.2, 11.8, 12.0, 11.8, 11.2, 10.4, 9.6, 9.0,
            8.5, 8.3, 8.1, 8.1, 8.1, 8.1, 8.3, 8.5, 9.0, 9.6,
            10.4, 11.2, 11.8, 12.0, 11.8, 11.2, 10.4, 9.6, 9.0, 8.5,
            8.3, 8.1, 8.1, 8.1, 8.1, 8.3, 8.5, 9.0, 9.6, 10.4,
            11.2, 11.8, 12.0, 11.8, 11.2, 10.4, 9.6, 9.0, 8.5, 8.3,
            8.1, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0, 8.0,
            8.0,
          ],
          elevationGain: 19,
          elevationMin: 8.0,
          elevationMax: 12.0,
          route: [
            [31.4785, 120.352],
            [31.4799, 120.3516],
            [31.48092, 120.3505],
            [31.4813, 120.349],
            [31.48092, 120.3475],
            [31.4799, 120.3464],
            [31.4785, 120.346],
            [31.4771, 120.3464],
            [31.47608, 120.3475],
            [31.4757, 120.349],
            [31.47608, 120.3505],
            [31.4771, 120.3516],
            [31.4785, 120.352],
          ],
        },
      ],
    },
  },
];

export function getTrip(slug: string): Trip | undefined {
  return trips.find((trip) => trip.slug === slug);
}

export function getUpcomingTrip(): Trip | undefined {
  return trips.find((trip) => trip.status === "upcoming" || trip.status === "active");
}
