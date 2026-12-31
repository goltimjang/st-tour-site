// 해외 국가별 표시 정보와 색상 테마 (해외 골프장 지도용)
export type CountryMeta = {
  slug: string;
  name: string;
  flag: string;
  flight: string;
  season: string;
  blurb: string;
  /** 지도·강조 색 (국가마다 다른 인상을 주기 위함) */
  theme: { band: string; land: string; landDim: string; active: string; pin: string; accent: string };
};

export const countries: CountryMeta[] = [
  {
    slug: "japan",
    name: "일본",
    flag: "🇯🇵",
    flight: "인천에서 1시간 20분~",
    season: "규슈·오키나와는 겨울, 북해도는 여름",
    blurb: "규슈에서는 라운드를 마친 뒤 온천에 들러 하루를 마무리해 보세요.",
    theme: { band: "#7a1330", land: "#e7b9c4", landDim: "#5d2136", active: "#e8455f", pin: "#ffd166", accent: "#ffb3c1" },
  },
  {
    slug: "vietnam",
    name: "베트남",
    flag: "🇻🇳",
    flight: "인천에서 4시간 30분~",
    season: "11~4월 (다낭은 2~8월)",
    blurb: "다낭에서는 해안을 따라 자리한 여러 골프장을 한 번의 여행에서 둘러볼 수 있습니다.",
    theme: { band: "#0f4d3a", land: "#a8d8bf", landDim: "#1d5745", active: "#f5c518", pin: "#ff6b57", accent: "#ffe08a" },
  },
  {
    slug: "thailand",
    name: "태국",
    flag: "🇹🇭",
    flight: "인천에서 5시간 30분~",
    season: "11~2월 건기",
    blurb: "라운드에 집중하려면 골프텔을, 숙소에서 보내는 시간도 중요하다면 리조트를 추천합니다.",
    theme: { band: "#1b3a6b", land: "#b9cbe8", landDim: "#274470", active: "#ff8c42", pin: "#ffd166", accent: "#ffb37a" },
  },
  {
    slug: "china",
    name: "중국",
    flag: "🇨🇳",
    flight: "인천에서 1시간 30분~",
    season: "산둥 4~11월, 하이난은 겨울",
    blurb: "짧게 다녀오기에는 산둥이, 한겨울에 따뜻한 곳을 찾는다면 하이난이 좋습니다.",
    theme: { band: "#6b1a1a", land: "#e8c4a0", landDim: "#5a2828", active: "#f2b134", pin: "#ff5c4d", accent: "#ffcf7a" },
  },
  {
    slug: "philippines",
    name: "필리핀",
    flag: "🇵🇭",
    flight: "인천에서 4시간~",
    season: "11~5월 건기",
    blurb: "클락은 여러 코스를 오가며 라운드하기 좋고, 세부는 해변에서 쉬는 날을 두기 좋습니다.",
    theme: { band: "#12456b", land: "#a9d3e8", landDim: "#1c4c6e", active: "#ffcd3c", pin: "#ff6b6b", accent: "#9fe0ff" },
  },
  {
    slug: "malaysia",
    name: "말레이시아",
    flag: "🇲🇾",
    flight: "인천에서 5시간~",
    season: "연중 (11~1월 우기 유의)",
    blurb: "코타키나발루에는 해변 리조트 코스가 있습니다. 조호바루는 싱가포르와 가까워 두 도시를 함께 둘러보기 좋습니다.",
    theme: { band: "#123c5c", land: "#a6cfe0", landDim: "#1b4a68", active: "#ffc93c", pin: "#ff7f50", accent: "#ffd97d" },
  },
  {
    slug: "indonesia",
    name: "인도네시아",
    flag: "🇮🇩",
    flight: "인천에서 7시간~ (발리)",
    season: "4~10월 건기",
    blurb: "발리에서는 바다가 내려다보이는 절벽 위 코스가 인상적입니다. 짧은 여행이라면 바탐과 빈탄도 살펴보세요.",
    theme: { band: "#5c1230", land: "#e6b7c8", landDim: "#4d1f34", active: "#ff5c8a", pin: "#ffd166", accent: "#ffb3c9" },
  },
  {
    slug: "taiwan",
    name: "대만",
    flag: "🇹🇼",
    flight: "인천에서 2시간 30분~",
    season: "10~4월",
    blurb: "주말을 이용해 라운드를 즐기고 저녁에는 온천이나 야시장에 들러보세요.",
    theme: { band: "#1d3f5c", land: "#b3d1e0", landDim: "#254c6b", active: "#ff8fab", pin: "#ffd166", accent: "#a8dadc" },
  },
  {
    slug: "laos",
    name: "라오스",
    flag: "🇱🇦",
    flight: "인천에서 5시간~",
    season: "11~3월 건기",
    blurb: "메콩강 주변의 한적한 코스에서 느긋하게 라운드를 즐길 수 있습니다.",
    theme: { band: "#0f3c52", land: "#a8ccd8", landDim: "#1a4a60", active: "#f4a261", pin: "#ffd166", accent: "#ffcb8a" },
  },
  {
    slug: "guam",
    name: "괌·사이판",
    flag: "🇬🇺",
    flight: "인천에서 4시간 30분~",
    season: "연중 (12~5월 건기)",
    blurb: "가족과 해변에서 시간을 보내고 싶다면 오전이나 야간에 라운드할 수 있는 코스를 살펴보세요.",
    theme: { band: "#0d4f63", land: "#a5d8e6", landDim: "#175c70", active: "#ffcd3c", pin: "#ff7a59", accent: "#8fe3f5" },
  },
  {
    slug: "australia",
    name: "호주",
    flag: "🇦🇺",
    flight: "인천에서 10시간~",
    season: "9~11월, 3~5월 (한국 겨울은 호주 여름)",
    blurb: "한국이 겨울일 때 호주는 여름입니다. 멜버른에서는 샌드벨트 일대의 코스를 둘러보세요.",
    theme: { band: "#3d2a14", land: "#e8cba0", landDim: "#4a3620", active: "#ffb703", pin: "#e63946", accent: "#ffd88a" },
  },
  {
    slug: "usa",
    name: "미주",
    flag: "🇺🇸",
    flight: "인천에서 8시간~ (하와이)",
    season: "하와이 연중, 캘리포니아 4~10월",
    blurb: "하와이의 해안 리조트 코스와 캘리포니아의 페블비치가 대표적입니다.",
    theme: { band: "#1a2f5c", land: "#b8c9e8", landDim: "#243d6b", active: "#e63946", pin: "#ffd166", accent: "#a8c5f0" },
  },
  {
    slug: "mongolia",
    name: "몽골",
    flag: "🇲🇳",
    flight: "인천에서 3시간 30분~",
    season: "6~9월 (겨울은 라운드 불가)",
    blurb: "여름에는 초원에서 라운드를 즐기고, 하루쯤 승마나 초원 투어에 나서 보세요.",
    theme: { band: "#2d3f2a", land: "#c3d8b0", landDim: "#38492f", active: "#f4a261", pin: "#e76f51", accent: "#d4e8bd" },
  },
];


export const countryBySlug = Object.fromEntries(countries.map((c) => [c.slug, c]));
