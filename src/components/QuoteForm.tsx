"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { track } from "@/lib/analytics";
import { deliverQuote, usesInquiryBackend } from "@/lib/quote-delivery";
import InquiryVerification from "@/components/InquiryVerification";
import { isTravelDate, validTravelRange } from "@/lib/travel-date";
import { koreaToday } from "@/lib/booking-inquiry";
import { site } from "@/data/site";
import DestinationRegionChoices from "@/components/DestinationRegionChoices";
import { destinations, validDestinationRegion } from "@/data/destinations";
import Calendar, { stayLabel } from "@/components/Calendar";
import CoursePicker, { type PickItem } from "@/components/CoursePicker";
import krCourses from "@/data/golf-courses.json";
import ovCourses from "@/data/overseas-courses.json";

type Props = {
  type: "domestic" | "overseas";
  /** 골프장 리스트에서 "이 골프장으로 견적받기"로 진입 시 미리 채움 */
  prefillCourse?: string;
  prefillRegion?: string;
  /** 국가 페이지에서 진입 시 국가 미리 선택 */
  prefillCountry?: string;
  inquiryProduct?: { id: string; title: string; country: string; area: string; duration?: string; notice?: string };
  product?: { id: string; title: string; country: string; start: string; end: string; duration: string; course: string; area?: string; location?: string; alternateUrl?: string; departureOptions?: string[]; roomOptions?: string[]; notice?: string };
};

const REGIONS = ["수도권", "강원", "충청", "호남", "영남", "제주"];

// 1단계에서 고른 국가명 -> 해외 골프장 데이터의 국가 슬러그
const COUNTRY_SLUG: Record<string, string> = {
  일본: "japan", 태국: "thailand", 베트남: "vietnam", 중국: "china", 필리핀: "philippines",
  대만: "taiwan", 말레이시아: "malaysia", "괌·사이판": "guam", 인도네시아: "indonesia",
  라오스: "laos", 몽골: "mongolia", "하와이·미국": "usa", "호주·뉴질랜드": "australia",
};

function ctryFromUrl(q: URLSearchParams) {
  return q.get("country");
}

type KrCourse = { name: string; sido: string; city: string; region: string; type: string | null };
type OvCourse = { country: string; area: string; name: string; city?: string | null; holes?: number | null };
const PEOPLE_MIN = 1;
const FLIGHT_TIMES = ["미정", "새벽 (00~06시)", "오전 (06~12시)", "오후 (12~18시)", "저녁·밤 (18~24시)"];
const BUDGETS_DOM = ["30만원 이하", "30~50만원", "50~80만원", "80만원 이상", "상담하며 정할게요"];
const BUDGETS_OVS = ["60만원 이하", "60~100만원", "100~150만원", "150만원 이상", "상담하며 정할게요"];

export default function QuoteForm({ type, prefillCourse, prefillRegion, prefillCountry, product, inquiryProduct }: Props) {
  const isDom = type === "domestic";

  const boxRef = useRef<HTMLDivElement>(null);
  const sendingRef = useRef(false);
  const startedRef = useRef(false);
  const [step, setStep] = useState(1);

  /** 단계를 바꾸면 폼 상단이 화면에 오도록 맞춘다 (긴 폼에서 엉뚱한 위치로 가는 것 방지) */
  function goStep(next: number) {
    if (next > 1 && !startedRef.current) { track("quote_start", { kind: type, product_id: product?.id ?? inquiryProduct?.id ?? "custom" }); startedRef.current = true; }
    setStep(next);
    track("quote_step", { step: next, kind: type });
    requestAnimationFrame(() => {
      const el = boxRef.current;
      if (!el) return;
      const sectionNav = document.querySelector<HTMLElement>(".product-section-nav");
      const offset = sectionNav
        ? Math.max(90, (parseFloat(getComputedStyle(sectionNav).top) || 80) + sectionNav.getBoundingClientRect().height + 12)
        : 90;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "instant" });
      el.focus({ preventScroll: true });
    });
  }
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [failedRequest, setFailedRequest] = useState<{ subject: string; body: string } | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const attemptRef = useRef<{ fingerprint: string; no: string; key: string } | null>(null);

  const [verificationToken, setVerificationToken] = useState("");
  const [verificationReset, setVerificationReset] = useState(0);

  // Step 1
  const [regions, setRegions] = useState<string[]>(prefillRegion ? [prefillRegion] : []);
  const [country, setCountry] = useState(product?.country ?? inquiryProduct?.country ?? prefillCountry ?? "");
  const [area, setArea] = useState(product?.area ?? inquiryProduct?.area ?? "");
  const [dateMode, setDateMode] = useState<"date" | "flexible">("date");
  const [dateStart, setDateStart] = useState(product?.start ?? "");
  const [dateEnd, setDateEnd] = useState(product?.end ?? "");
  const [people, setPeople] = useState(4);

  // Step 2
  const [duration, setDuration] = useState(product?.duration ?? (inquiryProduct?.duration?.includes("·") ? "" : inquiryProduct?.duration) ?? "");
  const [rounds, setRounds] = useState("");
  const [lodging, setLodging] = useState(""); // 국내: 숙박 필요 여부 / 해외: 숙박 수준
  const [flight, setFlight] = useState(product ? "항공 포함" : inquiryProduct ? "항공 불포함" : "");
  const [outboundTime, setOutboundTime] = useState("미정");
  const [returnTime, setReturnTime] = useState("미정");
  const [budget, setBudget] = useState("");
  const [course, setCourse] = useState(product?.course ?? prefillCourse ?? "");
  const [memo, setMemo] = useState("");
  const [departure, setDeparture] = useState("상담 후 결정");
  const [room, setRoom] = useState("상담 후 결정");

  // Step 3
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [agree, setAgree] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [ticket, setTicket] = useState("");
  const [restored, setRestored] = useState(false);
  const draftKey = `st-quote-v3-${type}-${product?.id ?? inquiryProduct?.id ?? prefillCountry ?? "general"}`;
  const [draftNotice, setDraftNotice] = useState(false);

  // 국가·상품별 초안. 연락처·성함·이메일은 기기에 저장하지 않는다.
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search);
      const fromUrl = !product && !inquiryProduct && ["region", "country", "area", "start", "flexible", "picked"].some((k) => q.has(k));
      const raw = !fromUrl && localStorage.getItem(draftKey);
      if (raw) {
        const d = JSON.parse(raw);
        const compatible = !prefillCountry || d.country === prefillCountry;
        if (compatible && d.savedAt > Date.now() - 7 * 86400000) {
          if (Array.isArray(d.regions)) setRegions(d.regions.filter((r: string) => [...REGIONS, "추천 받고 싶어요"].includes(r)));
          if (!product && !inquiryProduct && typeof d.country === "string") {
            setCountry(d.country);
            setArea(validDestinationRegion(d.country, d.area));
          }
          if (!product && ["date", "flexible"].includes(d.dateMode)) setDateMode(d.dateMode);
          if (!product && isTravelDate(d.dateStart) && d.dateStart >= koreaToday()) setDateStart(d.dateStart);
          if (!product && validTravelRange(d.dateStart, d.dateEnd, koreaToday())) setDateEnd(d.dateEnd);
          if (!product && FLIGHT_TIMES.includes(d.outboundTime)) setOutboundTime(d.outboundTime);
          if (!product && FLIGHT_TIMES.includes(d.returnTime)) setReturnTime(d.returnTime);
          if (Number.isInteger(d.people) && d.people >= 1 && d.people <= 999) setPeople(d.people);
          if (product?.departureOptions?.includes(d.departure)) setDeparture(d.departure);
          if (product?.roomOptions?.includes(d.room)) setRoom(d.room);
          for (const [key, setter] of [["duration", setDuration], ["rounds", setRounds], ["lodging", setLodging], ["flight", setFlight], ["budget", setBudget], ["course", setCourse]] as const) {
            if (typeof d[key] === "string" && !product && !(inquiryProduct && key === "flight")) setter(d[key]);
          }
          setDraftNotice(true);
          // 복원해도 첫 단계에서 조건을 다시 확인한다.
        }
      }
      if (fromUrl) {
        const region = q.get("region");
        const ctry = q.get("country");
        const st = q.get("start");
        const en = q.get("end");
        if (isDom && region) setRegions(region.split(",").filter((r) => [...REGIONS, "추천 받고 싶어요"].includes(r)));
        if (!isDom && ctry && (!prefillCountry || prefillCountry === ctry) && (destinations.some((d) => d.name === ctry) || ctry === "추천 받고 싶어요")) setCountry(ctry);
        if (!isDom && (!ctry || !prefillCountry || prefillCountry === ctry)) {
          setArea(validDestinationRegion(prefillCountry || ctry || "", q.get("area")));
        }
        if (isTravelDate(st) && st >= koreaToday()) setDateStart(st);
        if (isTravelDate(en) && validTravelRange(st, en, koreaToday())) setDateEnd(en);
        if (q.get("flexible") === "1") { setDateMode("flexible"); }
      }
      const picked = q.get("picked") === "1" ? localStorage.getItem("st-picked") : null;
      if (picked && !product && !inquiryProduct) {
        const p = JSON.parse(picked);
        const intendedCountry = prefillCountry || ctryFromUrl(q);
        if (p && p.kind === type && Array.isArray(p.names) && (isDom || !intendedCountry || intendedCountry === p.country)) {
          setCourse(p.names.filter((n: unknown) => typeof n === "string").join(", "));
          if (!isDom && p.country && !intendedCountry) setCountry(p.country);
          if (isDom && Array.isArray(p.regions)) setRegions(p.regions.filter((r: string) => REGIONS.includes(r)));
        }
      }
    } catch { /* 손상된 초안은 새 양식으로 시작한다. */ }
    setRestored(true);
  }, [draftKey, isDom, prefillCountry, product, inquiryProduct, type]);

  useEffect(() => {
    if (!restored || done) return;
    try {
      localStorage.setItem(draftKey, JSON.stringify({ savedAt: Date.now(), regions, country, area, dateMode, dateStart, dateEnd, outboundTime, returnTime, people, duration, rounds, lodging, flight, budget, course, departure, room }));
    } catch { /* 저장 불가 환경에서도 견적 접수는 사용할 수 있다. */ }
  }, [restored, done, regions, country, area, dateMode, dateStart, dateEnd, outboundTime, returnTime, people, duration, rounds, lodging, flight, budget, course, departure, room, draftKey]);

  // 달력 선택 시 "○박 ○일" 자동 계산 (출발·도착 모두 선택해야 완성)
  const stay = dateMode === "date" ? (product?.duration ?? stayLabel(dateStart, dateEnd)) : "";
  // 1단계 선택에 맞춘 골프장 선택기 범위
  const pickScope = useMemo(() => {
    if (isDom) {
      const rs = regions.length > 0 ? regions : REGIONS;
      const items: PickItem[] = (krCourses as KrCourse[])
        .filter((c) => rs.includes(c.region))
        .map((c) => ({ name: c.name, sub: `${c.sido} ${c.city}${c.type ? ` · ${c.type}` : ""}`, group: c.region }));
      return { items, groups: rs, label: regions.length > 0 ? regions.join("·") : "전국" };
    }
    const slug = COUNTRY_SLUG[country];
    if (!slug) return null; // 목록 없는 국가는 직접 입력만
    const list = (ovCourses as OvCourse[]).filter((c) => c.country === slug);
    if (list.length === 0) return null;
    const items: PickItem[] = list.map((c) => ({
      name: c.name,
      sub: `${c.area}${c.city && c.city !== c.area ? ` · ${c.city}` : ""}${c.holes ? ` · ${c.holes}홀` : ""}`,
      group: c.area,
    }));
    return { items, groups: Array.from(new Set(list.map((c) => c.area))), label: country };
  }, [isDom, regions, country]);

  const whenLabel = dateMode === "date"
    ? validTravelRange(dateStart, dateEnd, koreaToday())
      ? `${dateStart.replace(/-/g, ". ")} ~ ${dateEnd.replace(/-/g, ". ")} (${stay})`
      : ""
    : `미정${duration && duration !== "미정" ? ` · ${duration}` : ""}`;
  const step1Ok = isDom
    ? regions.length > 0 && whenLabel && people >= PEOPLE_MIN
    : country && whenLabel && people >= PEOPLE_MIN;
  const phoneOk = /^0\d{8,10}$/.test(phone.replace(/[\s()-]/g, ""));
  const cleanEmail = email.trim();
  const emailOk = !cleanEmail || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
  const step3Ok = Boolean(step1Ok) && name.trim().length >= 1 && phoneOk && emailOk && agree;

  const destinationLabel = isDom ? regions.join(", ") : [country, area].filter(Boolean).join(" · ");

  function selectCountry(next: string) {
    if (next === country) return;
    setCountry(next);
    setArea("");
    setCourse("");
  }

  function toggleRegion(r: string) {
    setRegions((prev) => (prev.includes(r) ? prev.filter((x) => x !== r) : [...prev, r]));
  }

  async function submit() {
    if (sendingRef.current || !step3Ok || (usesInquiryBackend && !verificationToken)) return;
    sendingRef.current = true;
    setSending(true);
    setError("");
    setFailedRequest(null);
    setCopyStatus("");
    const now = new Date();
    const no = `ST-${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    const payload = {
      접수번호: no,
      상품: product?.title ?? inquiryProduct?.title ?? "맞춤 골프투어",
      ...(inquiryProduct ? { 상품코드: inquiryProduct.id, 상품구성확인사항: inquiryProduct.notice || "출발일별 현지 구성 확인" } : {}),
      ...(product?.notice ? { 상품코드: product.id, 상품구성확인사항: product.notice } : {}),
      type: isDom ? "국내 골프투어" : "해외 골프투어",
      지역: destinationLabel,
      희망시기: whenLabel,
      인원: `${people}명`,
      기간: stay || duration || "미정",
      ...(product ? { 총라운드: "54홀 (18홀 × 3회)" } : {}),
      "1일 라운드": rounds || "미정",
      ...(isDom ? { 숙박: lodging || "미정" } : { 항공: inquiryProduct ? "항공 불포함 (현지 일정 견적)" : flight || "미정", 숙박수준: product?.roomOptions ? `희망 객실: ${room}` : lodging || "미정" }),
      ...(!isDom && !product ? { 가는편_출발희망시간: outboundTime, 오는편_출발희망시간: returnTime, 항공시간기준: "각 출발 공항 현지 시각, 희망 시간대이며 예약 확정 아님" } : {}),
      예산: budget || "미정",
      선호골프장: course || "없음(추천 요청)",
      요청사항: [product?.departureOptions ? `희망 출발 공항: ${departure}` : "", product?.roomOptions ? `희망 객실: ${room} (가능 여부·추가 비용 확인 요청)` : "", memo].filter(Boolean).join("\n") || "-",
      이름: name.trim(),
      연락처: phone.replace(/[\s()-]/g, ""),
      이메일: cleanEmail || "-",
    };
    // 동일 내용을 재시도하면 같은 참조번호를 유지해 운영자가 중복 여부를 확인할 수 있다.
    const fingerprint = JSON.stringify({ ...payload, 접수번호: "" });
    if (attemptRef.current?.fingerprint === fingerprint) payload.접수번호 = attemptRef.current.no;
    else attemptRef.current = { fingerprint, no, key: usesInquiryBackend ? crypto.randomUUID() : "" };
    const reference = payload.접수번호;
    const subject = `[에스티골프투어 견적 ${reference}] ${payload.type} · ${payload["지역"]} · ${name.trim()}님 (${people}명)`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const delivered = await deliverQuote({
        requestKey: attemptRef.current?.key, token: verificationToken, consent: agree,
        subject,
        email: cleanEmail,
        payload: { ...payload, 접수시각: new Date().toLocaleString("ko-KR") },
        signal: controller.signal,
      });
      track("quote_submit_success", { kind: type, product_id: product?.id ?? inquiryProduct?.id ?? "custom" });
      setTicket(delivered.receipt);
      try {
        localStorage.removeItem(draftKey);
        localStorage.removeItem("st-picked");
      } catch {}
      setDone(true);
      requestAnimationFrame(() => { boxRef.current?.scrollIntoView({ behavior: "instant", block: "start" }); boxRef.current?.focus({ preventScroll: true }); });
    } catch {
      track("quote_submit_error", { kind: type });
      setFailedRequest({
        subject,
        body: ["[에스티골프투어 견적 요청]", "온라인 접수 확인 전입니다. 아래 참조번호로 중복 여부를 확인해 주세요.", ...Object.entries(payload).map(([key, value]) => `${key === "접수번호" ? "요청 참조번호" : key}: ${value}`)].join("\n"),
      });
      setError("접수 여부를 확인하지 못했습니다. 입력 내용은 이 화면에 남아 있습니다. 아래 내용을 복사해 카카오톡으로 보내거나 이메일·전화로 전달해 주세요.");
    } finally {
      setVerificationReset(v => v + 1);
      clearTimeout(timeout);
      sendingRef.current = false;
      setSending(false);
    }
  }

  /* ---------------- 완료 화면 ---------------- */
  if (done) {
    return (
      <div ref={boxRef} tabIndex={-1} className="scroll-mt-24 rounded-2xl border border-line bg-white p-6 sm:p-10" role="status">
        <p className="eyebrow text-golddeep">견적 접수</p>
        <h3 className="headline text-2xl sm:text-3xl mt-2 mb-2">견적 요청이 접수되었습니다</h3>
        {ticket && (
          <p className="text-[14px] text-mute mb-4">
            접수번호 <b className="text-ink font-display text-[16px]">{ticket}</b>

          </p>
        )}
        <p className="text-[17px]">
          담당자가 요청하신 일정으로 예약이 가능한지 확인한 뒤 남겨 주신 연락처로 견적서를 보내드립니다.
          <br />
          <span className="text-mute">{site.company.hours}</span>
        </p>
        {usesInquiryBackend && <p className="mt-4 text-sm text-mute">접수 안내는 카카오 알림톡으로도 보내드립니다. 카카오톡 미이용 또는 발송 실패 시에는 이 화면의 접수번호를 확인해 주세요.</p>}
        <div className="mt-5 rounded-xl bg-paper p-5 text-[15px] leading-relaxed">
          <p className="font-bold mb-1">접수 내용</p>
          <p>
            {(product || inquiryProduct) && <><b>{product?.title ?? inquiryProduct?.title}</b><br /></>}
            {isDom ? "국내" : "해외"} · {destinationLabel} · {whenLabel} · {people}명
            {course ? ` · ${course}` : ""}
          </p>
        </div>
        <p className="mt-5 text-[15px] text-mute">
          빠른 상담을 원하시면 대표 직통번호로 전화해 주세요. {site.phone}
        </p>
        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <a href={site.phoneHref} className="btn btn-royal">전화 상담 {site.phone}</a>
          {site.kakaoUrl && (
            <a href={site.kakaoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">카카오톡 상담</a>
          )}
          <Link href={product?.alternateUrl ?? "/promotion"} className="btn btn-light">{product?.alternateUrl ? "다른 일정으로 문의하기" : "로얄CC 프로모션 보기"}</Link>
        </div>
        <p className="mt-6 text-[13px] text-mute">
          입력하신 개인정보는 견적 상담 목적으로만 사용되며, 최종 상담 또는 접수일로부터 1년 뒤 파기됩니다.
        </p>
      </div>
    );
  }

  /* ---------------- 입력 화면 ---------------- */
  return (
    <div ref={boxRef} tabIndex={-1} className="quote-form min-w-0 scroll-mt-24 rounded-2xl border border-line bg-white p-5 sm:p-6">
      <div className="mb-6 border-b border-line pb-4">
        <p className="text-sm font-bold text-royaldark" aria-live="polite">
          {step === 1 ? "여행 조건" : "연락처와 최종 확인"}
        </p>
        <h3 className="text-xl font-bold mt-1">{step === 1 ? "여행 일정과 인원을 알려주세요" : "일정과 연락처를 확인해 주세요"}</h3>
        <p className="text-sm text-mute mt-2">견적은 무료이며, 문의만으로 예약이나 결제가 진행되지 않습니다.</p>
      </div>
      {draftNotice && step === 1 && <p className="mb-5 text-sm text-mute" role="status">작성 중이던 내용을 불러왔습니다. 이어서 작성해 주세요.</p>}

      {step === 1 && (
        <div className="space-y-7">
          {product ? <div className="rounded-xl bg-paper p-4"><b>{product.title}</b><p>{product.start} ~ {product.end} · {product.duration}</p><p className="text-sm text-mute">{product.location ?? "베트남 닌빈 로얄CC · 항공 포함 · 총 54홀"}</p>{product.notice && <p className="mt-2 text-sm text-mute">{product.notice}</p>}<Link href={product.alternateUrl ?? "/overseas/vietnam/?flexible=1#quote"} className="inline-block py-2 underline text-royaldark">다른 날짜로 문의하기</Link></div> : <>
          {inquiryProduct ? <div className="rounded-xl bg-paper p-4"><p className="text-sm text-royaldark font-bold">선택한 상품</p><p className="font-semibold text-sm my-1">{inquiryProduct.title}</p><p className="text-sm">{inquiryProduct.country} · {inquiryProduct.area} · {inquiryProduct.duration}</p></div> : <>
          <Field label={isDom ? "희망 지역 (복수 선택 가능)" : "희망 국가"} required>
            {isDom ? (
              <div data-destinations="domestic" className="flex flex-wrap gap-2.5">
                {[...REGIONS, "추천 받고 싶어요"].map((r) => (
                  <button key={r} type="button" className="choice" data-on={regions.includes(r)} aria-pressed={regions.includes(r)} onClick={() => toggleRegion(r)}>
                    {r === "추천 받고 싶어요" ? "추천받기" : r}
                  </button>
                ))}
              </div>
            ) : (
              <div data-destinations="overseas" className="flex flex-wrap gap-2.5">
                {destinations.filter((d) => d.tier === 1).map((d) => (
                  <button key={d.slug} type="button" className="choice" data-on={country === d.name} aria-pressed={country === d.name} onClick={() => selectCountry(d.name)}>
                    {d.name}
                  </button>
                ))}
                <select
                  className="field !w-auto"
                  value={destinations.some((d) => d.tier !== 1 && d.name === country) ? country : ""}
                  onChange={(e) => { if (e.target.value) selectCountry(e.target.value); }}
                  aria-label="그 외 국가 선택"
                >
                  <option value="">그 외 여행지</option>
                  {destinations.filter((d) => d.tier !== 1).map((d) => (
                    <option key={d.slug} value={d.name}>{d.name}</option>
                  ))}
                </select>
                <button type="button" className="choice" data-on={country === "추천 받고 싶어요"} aria-pressed={country === "추천 받고 싶어요"} onClick={() => selectCountry("추천 받고 싶어요")}>
                  추천받기
                </button>
              </div>
            )}
          </Field>

          {!isDom && <DestinationRegionChoices country={country} value={area} onChange={setArea} />}
          </>}

          <Field label="희망 일정" required>
            <div className="grid grid-cols-2 gap-2 mb-3 max-w-[360px]">
              <button type="button" className="choice" data-on={dateMode === "date"} aria-pressed={dateMode === "date"} onClick={() => setDateMode("date")}>일정 입력</button>
              <button type="button" className="choice" data-on={dateMode === "flexible"} aria-pressed={dateMode === "flexible"} onClick={() => setDateMode("flexible")}>미정</button>
            </div>
            {dateMode === "date" && <Calendar start={dateStart} end={dateEnd} onChange={(s, e) => { setDateStart(s); setDateEnd(e); }} />}
            {inquiryProduct?.notice && <p className="mt-3 text-sm leading-relaxed rounded-lg bg-amber-50 p-3">{inquiryProduct.notice}</p>}
          </Field>
          </>}
          <Field label="인원" required>
            <div className="flex items-center gap-4">
              <button type="button" className="choice !min-w-[52px] text-xl" onClick={() => setPeople(Math.max(PEOPLE_MIN, people - 1))} aria-label="인원 줄이기">−</button>
              <span className="text-2xl font-display w-16 text-center" aria-live="polite">{people}명</span>
              <button type="button" className="choice !min-w-[52px] text-xl" onClick={() => setPeople(Math.min(999, people + 1))} aria-label="인원 늘리기">+</button>
            </div>
          </Field>

          {product?.departureOptions && <Field label="희망 출발 공항"><Choices value={departure} set={setDeparture} items={product.departureOptions} /></Field>}
          {product?.roomOptions && <Field label="희망 객실"><Choices value={room} set={setRoom} items={product.roomOptions} /><p className="mt-2 text-xs text-mute">객실은 선착순이며, 가능 여부와 추가 비용은 상담 후 안내합니다.</p></Field>}
          {product?.notice && <Field label="요청사항 (선택)"><textarea aria-label="요청사항" className="field min-h-[96px]" value={memo} onChange={e => setMemo(e.target.value)} placeholder="예: 동반자와 같은 객실 희망" /></Field>}

          {!product && <>
          {dateMode === "flexible" && <Field label="여행 기간">
            <Choices value={duration} set={setDuration} items={Array.from(new Set([...(inquiryProduct?.duration && !inquiryProduct.duration.includes("·") ? [inquiryProduct.duration] : []), ...(isDom ? ["당일", "1박 2일", "2박 3일", "3박 이상", "미정"] : ["2박 3일", "3박 4일", "3박 5일", "4박 이상", "미정"])]))} />
          </Field>}
          <Field label="하루 라운드 홀 수">
            <Choices value={rounds} set={setRounds} items={["18홀", "36홀", "상담 후 결정"]} />
            <p className="text-[13px] text-mute mt-2">날짜마다 홀 수가 다르면 요청사항에 적어 주세요.</p>
          </Field>
          {isDom ? (
            <Field label="숙박이 필요하신가요?">
              <Choices value={lodging} set={setLodging} items={["네, 숙박 포함", "아니요, 라운드만", "상담 후 결정"]} />
            </Field>
          ) : (
            <>
              <Field label="항공 포함 여부">
                {inquiryProduct ? <p className="text-sm text-mute">이 상품의 견적에는 항공권이 포함되지 않습니다.</p> : <>
                <Choices value={flight} set={setFlight} items={["항공 포함", "항공 불포함 (직접 예약)", "미정"]} /></>}
              </Field>
              <Field label="항공 출발 희망 시간">
                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="min-w-0"><span className="block text-sm font-semibold mb-2">가는 편</span><select aria-label="가는 편 출발 희망 시간" className="field" value={outboundTime} onChange={e => setOutboundTime(e.target.value)}>{FLIGHT_TIMES.map(t => <option key={t}>{t}</option>)}</select></label>
                  <label className="min-w-0"><span className="block text-sm font-semibold mb-2">오는 편</span><select aria-label="오는 편 출발 희망 시간" className="field" value={returnTime} onChange={e => setReturnTime(e.target.value)}>{FLIGHT_TIMES.map(t => <option key={t}>{t}</option>)}</select></label>
                </div>
                <p className="text-xs text-mute mt-2 leading-relaxed">출발하는 공항의 현지 시각으로 선택해 주세요. 항공편은 상담 후 확정합니다.</p>
              </Field>
              <Field label="선호 숙소">
                <Choices value={lodging} set={setLodging} items={["골프텔·실속", "4성급", "5성급·리조트", "풀빌라", "상담 후 결정"]} />
              </Field>
            </>
          )}
          <Field label="1인 예산 (선택)">
            <Choices value={budget} set={setBudget} items={isDom ? BUDGETS_DOM : BUDGETS_OVS} />
          </Field>
          <Field label="선호 골프장 (선택)">
            {pickScope ? (
              <CoursePicker
                value={course}
                onChange={setCourse}
                items={pickScope.items}
                groups={pickScope.groups}
                scopeLabel={pickScope.label}
                placeholder="비워 두시면 코스를 추천해 드립니다"
              />
            ) : (
              <input className="field" value={course} onChange={(e) => setCourse(e.target.value)} aria-label="선호 골프장" placeholder="골프장 이름을 입력해 주세요" />
            )}
          </Field>
          <Field label="요청사항 (선택)">
            <textarea aria-label="요청사항" className="field min-h-[96px]" value={memo} onChange={(e) => setMemo(e.target.value)} placeholder="부모님과 함께 가서 숙소와 골프장이 가까우면 좋겠습니다." />
          </Field>
          </>}
          <NextBtn disabled={!step1Ok} onClick={() => goStep(3)} label="연락처 남기기" />
          <CallEscape />
        </div>
      )}

      {step === 3 && (
        <div className="space-y-7">
          <div className="rounded-xl border border-line bg-paper p-4" data-testid="quote-summary">
            <p className="font-bold">{product?.title ?? inquiryProduct?.title ?? "맞춤 골프투어"}</p>
            <dl className="mt-2 space-y-1 text-[15px]"><div><dt className="inline text-mute">지역: </dt><dd className="inline">{destinationLabel}</dd></div><div><dt className="inline text-mute">일정: </dt><dd className="inline">{whenLabel}</dd></div><div><dt className="inline text-mute">인원: </dt><dd className="inline">{people}명</dd></div>{inquiryProduct && <div><dt className="inline text-mute">견적 기준: </dt><dd className="inline">항공 불포함 · 현지 일정</dd></div>}{course && <div><dt className="inline text-mute">골프장: </dt><dd className="inline">{course}</dd></div>}</dl>
            {!isDom && !product && <p className="mt-2 text-sm">항공 출발 희망: 가는 편 {outboundTime} · 오는 편 {returnTime}<span className="block text-xs text-mute">각 출발 공항 현지 시각 기준</span></p>}
            {product?.departureOptions && <p className="text-sm mt-2">희망 출발 공항: {departure}</p>}
            {product?.roomOptions && <p className="text-sm mt-2">희망 객실: {room} · 가능 여부와 추가 비용 확인 후 확정</p>}
            {product?.notice && <p className="text-sm mt-2 text-mute">{product.notice}</p>}
            {inquiryProduct?.notice && <p className="text-sm mt-3 text-mute">{inquiryProduct.notice}</p>}
            <button type="button" className="mt-2 py-2 underline text-royaldark font-semibold" onClick={() => goStep(1)}>여행 조건 수정</button>
          </div>
          <Field label="성함" htmlFor="quote-name" required>
            <input id="quote-name" required className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder="홍길동" autoComplete="name" />
          </Field>
          <Field label="연락처" htmlFor="quote-phone" required>
            <input id="quote-phone" required aria-invalid={!!phone && !phoneOk} className="field" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="010-0000-0000" autoComplete="tel" />
          </Field>
          <Field label="이메일 (선택)" htmlFor="quote-email">
            <input id="quote-email" aria-invalid={!!email && !emailOk} className="field" type="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="견적서를 받을 이메일이 있으면 적어주세요" autoComplete="email" />
          </Field>

          {!!phone && !phoneOk && <p className="text-sm text-red-700" role="alert">연락 가능한 전화번호 9~11자리를 확인해 주세요.</p>}
          {!!email && !emailOk && <p className="text-sm text-red-700" role="alert">이메일 형식을 확인해 주세요.</p>}
          <div className="rounded-xl bg-paper p-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1.5 h-5 w-5 accent-[#0B3B82]" />
              <span className="text-[15px]">
                <strong>[필수]</strong> 개인정보 수집·이용에 동의합니다.{" "}
                <button type="button" className="underline text-royal" onClick={() => setShowPrivacy(!showPrivacy)}>
                  {showPrivacy ? "접기" : "내용 보기"}
                </button>
              </span>
            </label>
            {showPrivacy && (
              <div className="mt-3 text-[13.5px] text-mute leading-relaxed border-t border-line pt-3">
                · 수집 목적: 골프투어 견적 상담 및 회신 (견적서 전달을 위한 전화·카카오톡·문자 발송 포함)
                <br />· 수집 항목: 이름, 연락처, 이메일(선택), 여행 조건(지역·날짜·인원 등)
                <br />· 보유 기간: 최종 상담 또는 접수일로부터 1년, 경과 시 지체 없이 파기
                <br />· 접수 처리: {usesInquiryBackend ? "Cloudflare 접수 서버에 저장합니다. 담당자 메일은 Resend로 접수번호·여행지·희망일·인원과 선택형 여행 조건을 전달하며, 이름·연락처·이메일·자유 입력 요청 원문은 포함하지 않습니다. 접수 알림톡은 SOLAPI·카카오를 통해 처리합니다. 국외 처리·보관 사항은 아래 상세 안내에서 확인하세요." : "Formspree, Inc.를 통해 요청 내용을 저장하고 담당자에게 이메일로 전달합니다. 미국 등 해외에서 처리될 수 있습니다."}
                <br />· 동의를 거부하실 수 있으나, 거부 시 견적 회신이 불가합니다.
                {" "}<a href="/privacy/#quote-processing" target="_blank" rel="noopener noreferrer" className="underline text-royal">접수 처리 상세 안내</a>
              </div>
            )}
            <p className="mt-2 text-xs leading-relaxed text-mute">{usesInquiryBackend ? "요청은 접수함에 저장됩니다. 담당자에게 선택형 견적 조건 요약을 이메일로 전달하며 고객 이름·연락처·이메일·자유 입력 요청 원문은 포함하지 않습니다. 카카오톡 미이용 또는 발송 실패 시 알림톡이 도착하지 않을 수 있으며, 화면의 접수번호로 접수 여부를 확인할 수 있습니다." : "온라인 접수는 Formspree를 통해 처리됩니다."} <a href="/privacy/#quote-processing" target="_blank" rel="noopener noreferrer" className="underline">처리·보관 안내</a></p>
          </div>

          <InquiryVerification onToken={setVerificationToken} resetKey={verificationReset} />

          {error && <div className="rounded-xl border border-red-200 bg-red-50 p-4 space-y-3">
            <p className="text-[15px] font-semibold text-red-700" role="alert">{error}</p>
            {failedRequest && <>
              <label className="block text-sm font-semibold" htmlFor="quote-recovery">전달할 견적 요청 내용</label>
              <textarea id="quote-recovery" readOnly className="field min-h-[160px] !text-sm bg-white" value={failedRequest.body} />
              <div className="grid sm:grid-cols-2 gap-2">
                <button type="button" className="btn btn-royal" onClick={async () => {
                  try { await navigator.clipboard.writeText(failedRequest.body); setCopyStatus("복사했습니다. 카카오톡 상담에 붙여넣어 보내주세요."); }
                  catch { setCopyStatus("자동 복사가 지원되지 않습니다. 위 입력창의 내용을 길게 눌러 선택하고 복사해 주세요."); }
                }}>견적 내용 복사</button>
                {site.kakaoUrl && <a href={site.kakaoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">카카오톡으로 전달</a>}
                <a className="btn btn-light" href={`mailto:${site.email}?subject=${encodeURIComponent(failedRequest.subject)}&body=${encodeURIComponent(failedRequest.body)}`}>메일 앱으로 보내기</a>
                <a className="btn btn-light" href={site.phoneHref}>전화로 문의</a>
              </div>
              <p className="text-sm" role="status">{copyStatus || "내용 복사나 메일 앱 열기만으로는 전송되지 않습니다. 열린 대화창이나 메일 앱에서 보내기를 눌러주세요."}</p>
              <p className="text-xs text-mute">메일 수신 주소: {site.email} · 중복 접수가 걱정되시면 요청 참조번호로 먼저 문의해 주세요.</p>
            </>}
          </div>}

          <div className="flex gap-3">
            <BackBtn onClick={() => goStep(1)} />
            <button type="button" className="btn btn-royal flex-1" disabled={!step3Ok || sending || (usesInquiryBackend && !verificationToken)} onClick={submit} style={!step3Ok || sending ? { opacity: 0.5, cursor: "not-allowed" } : undefined}>
              {sending ? "전송 중…" : "무료 견적 요청하기"}
            </button>
          </div>
          <CallEscape />
        </div>
      )}
    </div>
  );
}

/* ---------------- 소품 ---------------- */

function Field({ label, htmlFor, required, children }: { label: string; htmlFor?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="text-[16px] font-bold mb-2.5">
        {htmlFor ? <label htmlFor={htmlFor}>{label}</label> : label} {required && <span className="text-royal" aria-label="필수">*</span>}
      </legend>
      {children}
    </fieldset>
  );
}

function Choices({ value, set, items }: { value: string; set: (v: string) => void; items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {items.map((i) => (
        <button key={i} type="button" className="choice" data-on={value === i} aria-pressed={value === i} onClick={() => set(value === i ? "" : i)}>
          {i}
        </button>
      ))}
    </div>
  );
}

function NextBtn({ onClick, disabled, label = "다음" }: { onClick: () => void; disabled?: boolean; label?: string }) {
  return (
    <button type="button" className="btn btn-royal w-full sm:w-auto sm:min-w-[220px]" disabled={disabled} onClick={onClick} style={disabled ? { opacity: 0.5, cursor: "not-allowed" } : undefined}>
      {label} →
    </button>
  );
}

function BackBtn({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="btn btn-light" onClick={onClick}>
      ← 이전
    </button>
  );
}

function CallEscape() {
  return (
    <p className="text-[15px] text-mute border-t border-line pt-4">
      전화 상담{" "}
      <a href={site.phoneHref} className="font-bold text-royaldark underline">
        {site.phone}
      </a>{" "}
      · {site.company.hours}
    </p>
  );
}
