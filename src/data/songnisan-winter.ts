// 2026-12-20 제공 행사 문안과 포스터 기준. 잔여 팀 수는 전화로 확인한다.
export const winter = {
  slug: "songnisan",
  title: "속리산CC 겨울 골프 페스타",
  endsAt: Date.parse("2027-02-01T00:00:00+09:00"),
  period: "2026.12.18 ~ 2027.01.31",
  teeTimes: "09:40 ~ 12:07 전 시간대",
  limit: "선착순 200팀 한정",
  weekday: "25,000원",
  weekend: "45,000원",
  cart: "25,000원",
  deposit: "10,000원",
  noCaddie: "속리산CC에서 3회 이상 라운드한 팀원이 1명 이상일 때만 가능합니다.",
  poster: "/booking/songnisan/winter-festa-2026.jpg",
  preview: "/booking/songnisan/winter-festa-2026.webp",
};

const fees = `주중 ${winter.weekday} · 주말 ${winter.weekend}`;
export const winterSummary = `${winter.period}, ${winter.limit}. 그린피 ${fees}. 2인·3인 플레이 시 카트비는 1인 ${winter.cart}입니다.`;
export const winterFaqs = [
  [
    "두세 명도 예약할 수 있나요?",
    `네. 두 분이 오셔도, 세 분이 오셔도 카트비는 1인당 ${winter.cart}입니다. 그린피는 별도입니다.`,
  ],
  ["노캐디로 라운드하려면 어떤 조건이 있나요?", winter.noCaddie],
  [
    "예약금은 그린피와 별도로 내나요?",
    `아니요. 예약할 때 그린피 중 1인당 ${winter.deposit}을 미리 입금하시면 됩니다.`,
  ],
  [
    "특가로 예약하려면 어떻게 해야 하나요?",
    `전화로 날짜와 시간대, 인원을 알려주세요. 행사 기간(${winter.period}) 중 ${winter.teeTimes}에 특가가 적용됩니다. 선착순 200팀이 차면 조기 마감되니 남은 티타임과 예약 확정 여부를 담당자에게 확인해 주세요.`,
  ],
];
