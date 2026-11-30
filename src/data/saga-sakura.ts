const base = "/products/saga-sakura-2027";
const price = "1,390,000원";
const priceLabel = "12월 사전 특가";
const priceDisclaimer = "항공료에 따라 상품 금액이 변동될 수 있습니다.";

export const sagaSakura = {
  slug: "saga-sakura-2027",
  title: "일본 사가현 벚꽃 3색 골프투어",
  path: `${base}/`,
  start: "2027-03-28", end: "2027-03-31", duration: "3박 4일",
  date: "2027.03.28(일) ~ 03.31(수)",
  price, priceValue: 1390000, priceLabel, priceDisclaimer,
  summary: `청주·인천 출발, ${priceLabel} 왕복 항공 포함 1인 ${price}. ${priceDisclaimer} 텐잔CC·사가클래식CC·와카키CC 54홀과 다케오 벚꽃 산책, 온천을 함께하는 3박 4일 일본 골프여행입니다.`,
  hotel: "타쿠 시티 호텔 마쓰야",
  poster: { src: `${base}/poster.webp`, width: 1100, height: 1549 },
  includes: ["왕복 항공료 · 유류할증료 · 항공 세금", "타쿠 시티 호텔 마쓰야 3박", "조식 3회 · 석식 3회", "총 54홀 그린피 · 카트비 · 로커비 · 입탕세", "일정상 송영차량", "다케오 벚꽃 관광 · 다케오 온천"],
  excludes: ["여행자보험", "중식", "귀국일 석식", "개인 경비"],
  courses: [
    { name: "텐잔CC", day: "3.29 월요일", image: `${base}/tenzan-hole-8.webp`, caption: "텐잔CC 8번 홀 · 그린과 벙커", description: "넓은 코스와 완만한 기복을 갖춘 텐잔에서 첫 라운드를 시작합니다.", url: "https://tccgolf.com/course/" },
    { name: "사가클래식CC", day: "3.30 화요일", image: `${base}/saga-classic.webp`, caption: "사가클래식CC · 수변과 비치 벙커가 있는 18번 홀", description: "수변과 벙커가 어우러진 코스. 18번 홀의 비치 벙커까지, 서로 다른 홀의 표정을 즐겨보세요.", url: "https://cm-g.co.jp/saga/course/in/" },
    { name: "와카키CC", day: "3.31 수요일", image: `${base}/wakaki.webp`, caption: "와카키CC · 물길과 페어웨이 항공 전경", description: "물길과 산능선이 펼쳐지는 코스에서 마지막 18홀 셀프 라운드를 즐깁니다.", url: "https://booking.pacificgolf.co.jp/guide/125.html" },
  ],
  itinerary: [
    { date: "03.28", weekday: "일요일", title: "후쿠오카 도착, 호텔 체크인", plan: ["청주 또는 인천에서 후쿠오카로 출발", "도착 후 송영차량으로 타쿠 시티 호텔 마쓰야 이동", "석식 및 체크인"], meal: "석식: 호텔식 또는 외부식" },
    { date: "03.29", weekday: "월요일", title: "텐잔CC 18홀과 벚꽃 산책", plan: ["호텔 조식 후 텐잔CC 18홀 라운드", "다케오신사 → 녹나무 → 다케오 시립도서관 산책", "저녁 후나모리 사시미 특식"], meal: "조식: 호텔식 / 중식: 개별식 / 석식: 후나모리 사시미 특식" },
    { date: "03.30", weekday: "화요일", title: "사가클래식CC 18홀과 다케오 온천", plan: ["호텔 조식 후 사가클래식CC 18홀 라운드", "라운드 후 다케오 온천욕", "호텔 복귀, 석식 및 휴식"], meal: "조식: 호텔식 / 중식: 개별식 / 석식: 호텔식" },
    { date: "03.31", weekday: "수요일", title: "와카키CC 18홀, 쇼핑 후 귀국", plan: ["호텔 조식 후 와카키CC 18홀 셀프 라운드", "도스 프리미엄 아울렛 자유 쇼핑 후 후쿠오카공항 이동", "청주 또는 인천으로 귀국"], meal: "조식: 호텔식 / 중식·석식: 개별식" },
  ],
  faq: [
    ["139만원에 항공료도 포함되나요?", `네. ${priceLabel} 기준 1인 ${price}에 왕복 항공료·유류할증료·항공 세금이 포함됩니다. ${priceDisclaimer} 중식·귀국일 석식·여행자보험·개인 경비는 별도입니다. 최종 금액과 조건은 예약 전 견적서에서 확인하세요.`],
    ["청주와 인천 중 출발지를 고를 수 있나요?", "네. 견적 요청에서 희망 출발 공항을 선택해주세요. 공항별 항공편과 좌석 가능 여부는 상담 후 확정하며, 인천편 항공사·시간은 개별 안내합니다."],
    ["혼자 또는 여러 명이 함께 신청해도 되나요?", "견적 요청은 1명부터 가능합니다. 객실은 선착순으로 1·2·4인실 희망을 접수하며, 객실별 가능 여부와 추가 비용은 예약 전 확인해드립니다."],
    ["벚꽃은 꼭 볼 수 있나요?", "벚꽃 산책이 포함된 봄 일정입니다. 개화 시기는 기온과 날씨에 따라 달라져 만개나 특정 개화 상태를 보장하지 않습니다."],
    ["견적을 요청하면 바로 예약되나요?", "아니요. 요청 내용을 확인한 뒤 항공·객실·티타임, 최종 금액과 변경·취소 조건을 안내합니다. 견적 요청만으로 결제되거나 예약이 확정되지 않습니다."],
  ],
};

export const sagaQuote = {
  id: sagaSakura.slug, title: sagaSakura.title, country: "일본", area: "사가현",
  start: sagaSakura.start, end: sagaSakura.end, duration: sagaSakura.duration,
  course: "텐잔CC · 사가클래식CC · 와카키CC",
  location: "일본 사가현 · 항공 포함 · 총 54홀",
  alternateUrl: "/overseas/japan/?flexible=1#quote",
  departureOptions: ["청주", "인천", "상담 후 결정"],
  roomOptions: ["1인실", "2인실", "4인실", "상담 후 결정"],
  notice: `${priceLabel} 왕복 항공 포함 1인 ${price}. ${priceDisclaimer} 항공편·객실별 최종 금액과 가능 여부는 견적에서 확인합니다.`,
};
