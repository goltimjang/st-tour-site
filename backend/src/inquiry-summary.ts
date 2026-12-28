import { destinations } from "../../src/data/destinations";
import { bookingCourses } from "../../src/data/booking-courses";
import { products } from "../../src/data/products";

export const SUMMARY_CONSENT_VERSION = "2026-12-28-backend-v3";
export const LEGACY_CONSENT_VERSION = "2026-10-11-backend-v2";

type Row = { kind: string; payload: string; consent_version: string };
const unknown = "관리자 확인";
const domestic = ["수도권", "강원", "충청", "호남", "영남", "제주", "추천 받고 싶어요"];
const choices: Record<string, readonly string[]> = {
  "1일 라운드": ["18홀", "36홀", "상담 후 결정", "미정"],
  숙박: ["네, 숙박 포함", "아니요, 라운드만", "상담 후 결정", "미정"],
  항공: ["항공 포함", "항공 불포함 (직접 예약)", "항공 불포함 (현지 일정 견적)", "미정"],
  숙박수준: ["골프텔·실속", "4성급", "5성급·리조트", "풀빌라", "상담 후 결정", "미정"],
  예산: ["30만원 이하", "30~50만원", "50~80만원", "80만원 이상", "60만원 이하", "60~100만원", "100~150만원", "150만원 이상", "상담하며 정할게요", "미정"],
  가는편_출발희망시간: ["미정", "새벽 (00~06시)", "오전 (06~12시)", "오후 (12~18시)", "저녁·밤 (18~24시)"],
  오는편_출발희망시간: ["미정", "새벽 (00~06시)", "오전 (06~12시)", "오후 (12~18시)", "저녁·밤 (18~24시)"],
};
const duration = (value: string) =>
  /^(?:당일|미정|[0-9]{1,2}박 [0-9]{1,2}일|[0-9]{1,2}박 이상)$/.test(value) ? value : "";
const validDate = (value: string) =>
  /^20\d{2}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) &&
  new Date(value).toISOString().slice(0, 10) === value;
function dateLabel(value: string) {
  if (value === "미정" || value.startsWith("미정 · ")) return "미정";
  const match = /^(20\d{2}\. \d{2}\. \d{2}) ~ (20\d{2}\. \d{2}\. \d{2})(?: \((?:당일|[0-9]{1,2}박 [0-9]{1,2}일)\))?$/.exec(value);
  if (!match) return unknown;
  const a = match[1].replaceAll(". ", "-"), b = match[2].replaceAll(". ", "-");
  return validDate(a) && validDate(b) && a <= b ? a + " ~ " + b : unknown;
}
// Every transmitted value is either a fixed label, approved public catalog value,
// tightly validated date/count, or predefined choice. Never echo arbitrary payload text.
export function inquirySummary(row: Row): string | undefined {
  if (row.consent_version !== SUMMARY_CONSENT_VERSION) return;
  let p: Record<string, unknown>;
  try { p = JSON.parse(row.payload); } catch { return; }
  if (!p || typeof p !== "object" || Array.isArray(p)) return;
  const v = (key: string) => typeof p[key] === "string" ? p[key] as string : "";
  const lines = ["[문의 요약 v3]", "상태: 접수 (예약 미확정)"];
  if (row.kind === "booking") {
    const course = bookingCourses.find(c => c.slug === v("상품코드") && c.name === v("골프장"));
    lines.push("유형: 할인부킹", "여행지/상품: " + (course ? course.name : unknown),
      "희망 일정: " + (validDate(v("희망날짜")) ? v("희망날짜") : unknown),
      "인원: " + (/^(?:[34]명|단체 (?:[1-9]|10)팀)$/.test(v("인원")) ? v("인원") : unknown),
      "희망 시간: " + (["1부","2부","3부","시간대 무관"].includes(v("희망부")) ? v("희망부") : unknown));
  } else if (row.kind === "tour") {
    const isDomestic = v("type") === "국내 골프투어";
    const isOverseas = v("type") === "해외 골프투어";
    const product = products.find(p => p.title === v("상품") && (!v("상품코드") || p.slug === v("상품코드")));
    let place = unknown;
    if (isDomestic) {
      const regions = v("지역").split(", ");
      if (regions.length && regions.every(r => domestic.includes(r))) place = regions.join(", ");
    } else if (isOverseas) {
      for (const country of destinations) {
        if (v("지역") === country.name) { place = country.name; break; }
        if (country.cities.some(city => v("지역") === country.name + " · " + city)) { place = v("지역"); break; }
      }
      if (place === unknown && product && (v("지역") === product.country || v("지역") === product.country + " · " + product.area)) place = v("지역");
    }
    lines.push("유형: " + (isDomestic ? "국내 골프투어" : isOverseas ? "해외 골프투어" : unknown),
      "여행지/상품: " + place, "희망 일정: " + dateLabel(v("희망시기")),
      "인원: " + (/^[1-9]\d{0,2}명$/.test(v("인원")) ? v("인원") : unknown));
    if (product) lines.push("상품: " + product.title);
    const stay = duration(v("기간"));
    if (stay) lines.push("기간: " + stay);
    for (const [key, list] of Object.entries(choices)) {
      const value = v(key);
      if (value && list.includes(value)) lines.push(key + ": " + value);
    }
    if (v("선호골프장") && v("선호골프장") !== "없음(추천 요청)") lines.push("선호골프장: 별도 지정 있음 (관리자 확인)");
  } else return;
  const memo = v("요청사항").trim();
  lines.push("추가 요청 메모: " + (memo && memo !== "-" && memo !== "없음" ? "있음 (원문은 관리자 확인)" : "없음"), "[문의 요약 끝]");
  return lines.join("\n");
}
