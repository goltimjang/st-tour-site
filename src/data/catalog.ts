import { publishedProducts } from "./products";

export const catalogCountries = [
  { slug: "vietnam", name: "베트남", intro: "하노이·하이퐁에서는 골프텔에 머물며 라운드에 집중할 수 있습니다. 다낭과 나트랑에는 여러 코스를 도는 5일 일정이 있습니다." },
  { slug: "thailand", name: "태국", intro: "방콕에서는 도심 호텔과 골프텔 중 숙소를 고를 수 있습니다. 파타야와 치앙마이의 5일 일정도 함께 비교해 보세요." },
  { slug: "japan", name: "일본", intro: "사가현에서는 세 곳의 골프장을 돌고 다케오 온천에 들릅니다. 미야자키와 가고시마에는 골프텔에 머무는 4일 일정이 있습니다." },
  { slug: "china", name: "중국", intro: "칭다오와 옌타이는 골프텔에서 지내는 3일 일정으로 다녀올 수 있습니다. 여러 코스를 경험하고 싶다면 샤먼과 광저우의 다색골프를 추천합니다." },
  { slug: "philippines", name: "필리핀", intro: "클락에서 5일을 보내는 세 가지 일정입니다. 라운드가 중심이라면 레이크우드CC 골프텔을, 저녁에 시내를 둘러보려면 한인타운이나 도심 호텔을 추천합니다." },
  { slug: "guam-saipan", name: "괌·사이판", intro: "괌에서는 파인이스트와 레오팔레스 리조트에 머물 수 있습니다. 사이판에는 코럴오션과 라오라오베이 두 코스를 도는 5일 일정이 있습니다." },
  { slug: "malaysia", name: "말레이시아", intro: "코타키나발루 보르네오CC 골프텔에 머무는 6일 일정입니다. 출발일에 맞춰 라운드 횟수와 객실, 식사 포함 여부를 확인해 드립니다." },
  { slug: "laos", name: "라오스", intro: "비엔티안 시내 호텔에서 출발해 롱비엔과 레이크뷰 등 여러 코스를 돌아봅니다. 부산에서 출발하는 5일 일정도 있습니다." },
  { slug: "indonesia", name: "인도네시아", intro: "바탐에서 여러 코스를 도는 5일 일정입니다. 조금 더 길게 머물고 싶다면 9일 동안 7회 라운드하는 상품도 있습니다." },
  { slug: "usa", name: "하와이·미국", intro: "하와이에서는 오아후에 머물거나 크루즈로 네 섬을 여행할 수 있습니다. 미국 서부에는 페블비치와 라스베가스 일정이 있습니다. 항공권은 별도입니다." },
  { slug: "scotland", name: "스코틀랜드", intro: "세인트앤드루스에서의 라운드와 2027년 디오픈 관람 일정을 소개합니다. 코스와 티타임, 대회 관람 조건과 항공편은 예약 전에 확인해 주세요." },
  { slug: "turkiye", name: "튀르키예", intro: "안탈리아의 레그넘 카리야 리조트에서 보내는 8일 일정입니다. 항공권은 별도이며, 상담 시 항공료를 더한 총비용도 확인해 드립니다." },
  { slug: "mexico", name: "멕시코", intro: "로스카보스의 여러 코스를 도는 9일 일정입니다. 출발 항공편에 따라 여행 기간이 달라질 수 있어 코스와 차량, 숙소를 상담 후 확정합니다." },
].map(c => ({ ...c, image: `/images/destinations/${c.slug}.webp`, products: publishedProducts.filter(p => p.country === c.name) }));
export const countryHref = (name: string) => `/products/country/${catalogCountries.find(c => c.name === name)?.slug ?? "vietnam"}/`;
