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

export type PlaceRole = "hotel" | "partner" | "airport" | "station";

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

/**
 * 공개 저장소용 데이터입니다.
 * 숙소 브랜드명·협력사명·정확한 주소·연락처·항공편명은 의도적으로 마스킹했습니다.
 * 실제 값은 gitignore된 private/details.md 에 보관하세요.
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
      "11/29 12:40 숴팡공항 도착 후 신우구 숙소에 체크인합니다. 11/30~12/01 고객사 R&D센터(차 5~10분)에서 미팅, 12/02 07:40편으로 귀국합니다. 도착일 아침 최저 1℃지만 도착 시각엔 15℃ 안팎이고, 귀국일은 05:45 숙소 출발이라 전날 밤 준비가 필요합니다.",
    weather: {
      headline: "11/29(일) 맑음 · 1℃ / 15℃ · 강수 0%",
      source:
        "우시시 기상대 공식 발표(2026-11-27 11:00) 및 중국기상국 예보 기준. 모델 예보에 따라 1~2℃ 차이 있을 수 있음.",
      days: [
        {
          date: "2026-11-28",
          label: "11/28 (토)",
          condition: "구름 조금",
          icon: "cloud-sun",
          high: 15,
          low: 5,
          precip: 1,
          wind: "서북풍 4~5급",
          note: "한랭전선 통과 · 바람 강함",
        },
        {
          date: "2026-11-29",
          label: "11/29 (일)",
          condition: "맑음",
          icon: "sun",
          high: 15,
          low: 1,
          precip: 0,
          wind: "남풍 2~3급",
          note: "아침 1℃ · 도착 시각 15℃ 안팎",
        },
        {
          date: "2026-11-30",
          label: "11/30 (월)",
          condition: "맑음",
          icon: "sun",
          high: 20,
          low: 9,
          precip: 0,
          wind: "남풍 2급",
          note: "낮 기온 빠르게 회복",
        },
        {
          date: "2026-12-01",
          label: "12/01 (화)",
          condition: "맑음",
          icon: "sun",
          high: 23,
          low: 9,
          precip: 0,
          wind: "약한 바람",
          note: "",
        },
        {
          date: "2026-12-02",
          label: "12/02 (수)",
          condition: "구름 많음",
          icon: "cloud",
          high: 23,
          low: 11,
          precip: 10,
          wind: "남서풍 2급",
          note: "새벽 06시 약 11℃ · 연무 가능",
        },
      ],
      alerts: [
        "11/29 아침 최저 1℃ 내외 — 우시시기상대 한랭전선 특보 (11/27 11:00 발표). 단, 도착 시각(12:40)에는 15℃ 안팎",
        "11/30부터 낮 최고 20℃ 이상으로 빠르게 회복 — 11/30~12/01은 레이어드로 대응",
        "습도 30~40% — 매우 건조. 립밤·핸드크림 챙기기",
        "연무 가능성 — 중국 공식 AQI 44~69(좋음~보통), 모델 예보는 156(나쁨). 마스크 권장",
        "강수 0~10% — 우산 불필요",
      ],
    },
    flights: [
      {
        direction: "outbound",
        airline: "중국동방항공",
        airlineCode: "MU",
        flightNo: "MU ****",
        date: "2026-11-29",
        fromCode: "ICN",
        fromName: "인천국제공항",
        fromTime: "11:50",
        toCode: "WUX",
        toName: "쑤난 숴팡 국제공항",
        toTime: "12:40",
        duration: "1시간 50분",
        direct: true,
        note: "출발 11:50(KST) = 현지 10:50, 도착 12:40(CST). 시차 -1시간. 출발 2시간 전(09:50) 공항 도착 권장",
      },
      {
        direction: "return",
        airline: "중국동방항공",
        airlineCode: "MU",
        flightNo: "MU ****",
        date: "2026-12-02",
        fromCode: "WUX",
        fromName: "쑤난 숴팡 국제공항",
        fromTime: "07:40",
        toCode: "ICN",
        toName: "인천국제공항",
        toTime: "10:45",
        duration: "2시간 5분",
        direct: true,
        note: "07:40(CST) 출발 → 10:45(KST) 도착. 공항 06:10 도착 목표 → 숙소 05:55 출발",
      },
    ],
    places: [
      {
        role: "hotel",
        name: "숙소 (신우구 비즈니스 호텔)",
        addressLocal: "无锡市新吴区",
        distance: "숴팡공항 8.4km / 차 15분",
        note: "체크인 14:00 · 체크아웃 12:00 (귀국일은 익스프레스 체크아웃 필요) · 1회용품(칫솔·면도기) 미제공 · 인근 몰 도보 5분",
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
            detail: "출발 2시간 전. 체크인·보안검색·면세점",
            place: "인천국제공항 (ICN)",
            kind: "travel",
          },
          {
            time: "11:50",
            title: "출국편 출발",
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
            title: "공항 → 숙소 이동",
            detail: "택시 15분. 픽업 있으면 더 빠름",
            place: "숴팡공항 → 숙소",
            kind: "travel",
          },
          {
            time: "13:50",
            title: "숙소 체크인",
            detail: "정식 체크인 14:00 — 일찍 도착하면 짐 보관 후 로비 대기",
            place: "숙소",
            kind: "rest",
          },
          {
            time: "15:00",
            title: "자료 준비 · 여유",
            detail: "다음 날 미팅 자료 점검, 위챗/결제 수단 최종 확인",
            kind: "rest",
          },
          {
            time: "18:30",
            title: "저녁",
            detail: "숙소 인근 몰 도보 5분 — 호텔 레스토랑보다 가성비 좋음",
            place: "인근 몰",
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
            time: "07:30",
            title: "조식",
            detail: "숙소 2F 뷔페",
            place: "숙소",
            kind: "meal",
          },
          {
            time: "08:10",
            title: "숙소 출발",
            detail: "프런트에 택시 예약. 8:30~9:00 정체 구간 회피",
            place: "숙소 로비",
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
            detail: "상대측 안내 또는 인근 식당",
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
            place: "숙소",
            kind: "rest",
          },
          {
            time: "19:00",
            title: "저녁 (상대측 초청 가능)",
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
            detail: "새벽 기온 약 11℃ — 겉옷 준비",
            kind: "rest",
          },
          {
            time: "05:45",
            title: "익스프레스 체크아웃",
            detail: "전날 밤 프런트에 사전 요청 필수",
            place: "숙소",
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
            title: "귀국편 출발",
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
        label: "중국 비자 / 무비자 요건 확인",
        detail: "방문 목적·체류일수 기준 사전 확인",
        category: "서류",
      },
      {
        id: "ticket",
        label: "항공권 e-티켓",
        detail: "항공사 앱 또는 웹에서 예약 확인",
        category: "서류",
      },
      {
        id: "seat",
        label: "좌석 지정 · 수하물 규정 확인",
        detail: "운임 등급별 무료 위탁 허용량이 다름",
        category: "서류",
      },
      {
        id: "invitation",
        label: "초청장 · 방문 확인서",
        detail: "고객사 발급분 출력 또는 모바일 저장",
        category: "서류",
      },
      {
        id: "hotel-voucher",
        label: "숙소 예약 확인서",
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
        detail: "기내 반입은 100Wh 이하, 위탁 불가",
        category: "장비",
      },
      {
        id: "toiletries",
        label: "칫솔 · 면도기",
        detail: "숙소에서 기본 제공하지 않음",
        category: "장비",
      },
      {
        id: "lipbalm",
        label: "립밤 · 핸드크림",
        detail: "습도 30%대, 매우 건조",
        category: "장비",
      },
      {
        id: "mask",
        label: "KF94 / N95 마스크",
        detail: "연무 가능성 대비",
        category: "건강",
      },
      {
        id: "medicine",
        label: "상비약",
        detail: "소화제 · 진통제 · 밴드",
        category: "건강",
      },
      {
        id: "water",
        label: "물병",
        detail: "숙소 난방으로 건조 — 수시 보충",
        category: "건강",
      },
      {
        id: "deck",
        label: "미팅 자료",
        detail: "USB + 클라우드 백업 이중화",
        category: "업무",
      },
      {
        id: "wechat",
        label: "위챗(WeChat) 설치 · 가입",
        detail: "현지 연락은 위챗이 기본",
        category: "업무",
      },
      {
        id: "pay",
        label: "알리페이 / 위챗페이 카드 연동",
        detail: "현금 사용처가 거의 없음",
        category: "업무",
      },
      {
        id: "network",
        label: "로밍 또는 eSIM 준비",
        detail: "구글·카카오톡 차단 — VPN 사전 설치·테스트",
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
          "가는 편 ICN 11:50 → WUX 12:40 (현지 UTC+8, 시차 -1시간, 직항 1시간 50분)",
          "오는 편 WUX 07:40 → ICN 10:45 (KST, 직항 2시간 5분)",
          "귀국일 05:45 체크아웃 — 전날 밤 익스프레스 체크아웃 + 택시 예약",
          "무료 위탁 수하물 허용량은 운임 등급별로 다름 — 예약 확인 필요",
          "12/02 06:00 공항 이동 시 기온 약 11℃ — 겉옷 필수",
        ],
      },
      {
        title: "이동",
        icon: "🚕",
        items: [
          "아침 8:30~9:00는 R&D 단지 출근 정체 구간 — 8:10 출발 권장",
          "디디(滴滴) 앱 또는 숙소 프런트 호출. 숙소→고객사 기본요금 수준(약 10~15위안)",
          "지하철 3호선 우시신구역은 숙소에서 4.5km — 도보 이용 불가",
          "숙소와 방문처 모두 신우구 생활권이라 이동 부담이 거의 없음",
        ],
      },
      {
        title: "결제 · 통신",
        icon: "💳",
        items: [
          "알리페이/위챗페이에 한국 카드 연동 필수 — 현금 사용처 거의 없음",
          "구글·카카오톡·인스타그램 차단 — VPN 미리 설치하고 출국 전 테스트",
          "eSIM(중국 데이터 전용) + 한국 번호 로밍 병행 권장",
          "숙소 와이파이는 속도 편차 있음 — 중요 통화는 로밍 사용",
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
        icon: "🍜",
        items: [
          "숙소 인근 몰에 식당·마트 밀집 (도보 5분)",
          "우시 대표 음식: 탕바오(汤包), 완탕, 백어(白鱼) — 회식에 나올 수 있음",
          "수돗물 음용 금지 — 생수 이용",
          "11/29 일몰 16:55, 12/02 일출 06:38 — 새벽 이동 시 아직 어두움",
        ],
      },
    ],
    links: [
      {
        label: "우시시 기상대",
        href: "http://www.wuxi.gov.cn",
        note: "공식 예보·특보 원문",
      },
      {
        label: "중국동방항공",
        href: "https://www.ceair.com",
        note: "예약 확인·좌석 지정",
      },
      {
        label: "쑤난 숴팡공항",
        href: "https://www.wuxiairport.com",
        note: "공항 공식 안내",
      },
      {
        label: "신우구 지도",
        href: "https://www.google.com/maps/search/?api=1&query=%E6%97%A0%E9%94%A1%E5%B8%82%E6%96%B0%E5%90%B4%E5%8C%BA",
        note: "숙소·방문처 소재 구역",
      },
      {
        label: "우시시 정부",
        href: "http://www.wuxi.gov.cn",
        note: "현지 행정·생활 정보",
      },
    ],
  },
];

export function getTrip(slug: string): Trip | undefined {
  return trips.find((trip) => trip.slug === slug);
}

export function getUpcomingTrip(): Trip | undefined {
  return trips.find((trip) => trip.status === "upcoming" || trip.status === "active");
}
