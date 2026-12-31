export type BookingCourse = {
  bookingMode?: "inquiry" | "phone"; logo?: string;
  slug: string; name: string; area: string; address: string; officialUrl: string;
  summary: string; features: { title: string; text: string }[];
  photos: { src: string; caption: string }[];
};

// Add verified courses here to generate their own enquiry pages and sitemap entries.
export const bookingCourses: BookingCourse[] = [{
  logo: "/booking/fourseven/logo.svg", slug: "fourseven-geumgang", name: "포세븐 금강CC", area: "전북 익산",
  address: "전북특별자치도 익산시 웅포면 강변로 130",
  officialUrl: "https://www.fourseven.co.kr/",
  summary: "금강을 따라 자리한 포세븐 금강CC에는 이스트와 웨스트 두 코스가 있습니다.",
  features: [
    { title: "EAST · WEST 코스", text: "연못과 소나무 사이로 페어웨이가 이어집니다. 배정 코스는 예약할 때 확인해 주세요." },
    { title: "클럽하우스", text: "티오프 전 일행과 만나고 라운드를 마친 뒤 잠시 쉬어 가는 곳입니다." },
    { title: "레스토랑", text: "라운드 전후로 식사를 계획하신다면 메뉴와 운영 시간, 식사비 포함 여부를 확인해 드립니다." },
  ],
  photos: [
    { src: "/booking/fourseven/1001-morning-course-4k.webp", caption: "아침 햇살이 비치는 코스 · AI 보정 이미지" },
    { src: "/booking/fourseven/1001-clubhouse-4k.webp", caption: "클럽하우스 외관 · AI 보정 이미지" },
    { src: "/booking/fourseven/1001-banquet-room-4k.webp", caption: "레스토랑·연회 공간 · AI 보정 이미지" },
    { src: "/booking/fourseven/1001-pavilion-pond-4k.webp", caption: "정자와 연못 · AI 보정 이미지" },
    { src: "/booking/fourseven/1001-course-aerial-4k.webp", caption: "코스 항공 전경 · AI 보정 이미지" },
    { src: "/booking/fourseven/1001-clubhouse-aerial-4k.webp", caption: "클럽하우스 항공 전경 · AI 보정 이미지" },
    { src: "/booking/fourseven/1001-golf-event-4k.webp", caption: "골프 행사 현장 소개 · AI 보정 이미지" },
  ],
}, {
  slug: "songnisan", name: "속리산CC", area: "충북 보은", bookingMode: "phone",
  address: "충청북도 보은군 탄부면 평각상장로 230",
  officialUrl: "https://www.clublonge.com/Club/songnisan",
  summary: "구병산 능선을 바라보며 18홀을 도는 코스입니다. 전화로 날짜와 인원을 알려주시면 티타임과 할인 요금을 안내해 드립니다.",
  features: [
    { title: "EAST · WEST 18홀", text: "구병산 자락에 이스트 9홀과 웨스트 9홀이 자리합니다." },
    { title: "클럽하우스·로비", text: "클럽하우스 내부와 로비 전경입니다. 부대시설 운영 시간과 이용 조건은 예약할 때 확인하실 수 있습니다." },
    { title: "티타임과 이용 요금", text: "전화로 날짜와 시간대, 인원을 알려주시면 남은 티타임과 그린피, 카트비, 캐디피를 확인해 드립니다." },
  ],
  photos: [
    { src: "/booking/songnisan/course-ridge.webp", caption: "속리산CC 산 능선을 배경으로 한 코스 전경" },
    { src: "/booking/songnisan/clubhouse-day.webp", caption: "속리산CC 클럽하우스 주간 전경" },
    { src: "/booking/songnisan/lobby.webp", caption: "속리산CC 클럽하우스 로비" },
    { src: "/booking/songnisan/course-pond.webp", caption: "속리산CC 연못과 코스 전경" },
    { src: "/booking/songnisan/course-sunset.webp", caption: "속리산CC 해질 무렵 코스 전경" },
    { src: "/booking/songnisan/clubhouse-night.webp", caption: "속리산CC 클럽하우스 야경" },
  ],
}];
