"use client";
import { useKoreaDate } from "@/lib/useKoreaDate";

import { useState } from "react";
import { koreaToday } from "@/lib/booking-inquiry";
import { validTravelRange } from "@/lib/travel-date";
import { useRouter } from "next/navigation";
import { destinations } from "@/data/destinations";
import DestinationRegionChoices from "@/components/DestinationRegionChoices";
import styles from "./HeroQuoteWidget.module.css";
import { sagaSakura } from "@/data/saga-sakura";
import Link from "next/link";
import { track } from "@/lib/analytics";

const REGIONS = ["수도권", "강원", "충청", "호남", "영남", "제주"];
export default function HeroQuoteWidget() {
  const router = useRouter();
  const [kind, setKind] = useState<"domestic" | "overseas">("overseas");
  const [place, setPlace] = useState("");
  const [area, setArea] = useState("");
  const [flexible, setFlexible] = useState(true);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const today = useKoreaDate();
  function go() {
    if (!flexible && !validTravelRange(start, end, koreaToday())) return;
    const q = new URLSearchParams();
    q.set(kind === "domestic" ? "region" : "country", place || "추천 받고 싶어요");
    if (kind === "overseas" && area) q.set("area", area);
    if (flexible) q.set("flexible", "1");
    else { q.set("start", start); q.set("end", end); }
    track("quote_entry", { kind, source: "home" });
    router.push(`/${kind}/?${q.toString()}#quote`);
  }
  return (
    <div id="quick-quote" className={styles.quote}>
      <div className={styles.form}>
        <div className={styles.kinds} role="group" aria-label="여행 종류">
          {(["overseas", "domestic"] as const).map(k => <button key={k} type="button" aria-pressed={kind === k}
            onClick={() => { if (kind !== k) { setKind(k); setPlace(""); setArea(""); } }}>
            {k === "domestic" ? "국내 골프투어" : "해외 골프투어"}
          </button>)}
        </div>
        <div className={styles.place}>
          <label htmlFor="hero-place">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></svg>
            {kind === "domestic" ? "희망 지역" : "희망 국가"}
          </label>
          <select id="hero-place" value={place} onChange={(e) => { setPlace(e.target.value); setArea(""); }}>
            <option value="">{kind === "domestic" ? "지역 선택 · 미정" : "국가 선택 · 미정"}</option>
            {(kind === "domestic" ? REGIONS : destinations.map(d => d.name)).map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        {kind === "overseas" && place && <div className={styles.regions}>
          <DestinationRegionChoices country={place} value={area} onChange={setArea} />
        </div>}
        <div className={styles.plan} role="group" aria-label="희망 일정">
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6M17 2v6M3 11h18"/></svg>
            희망 일정
          </span>
          <div>
            <button type="button" aria-pressed={!flexible} onClick={() => setFlexible(false)}>일정 입력</button>
            <button type="button" aria-pressed={flexible} onClick={() => setFlexible(true)}>미정</button>
          </div>
        </div>
        {!flexible && <div className={styles.dates}>
          <label>출발일<input type="date" min={today} className="field" value={start} onChange={(e) => { setStart(e.target.value); if (end < e.target.value) setEnd(""); }} /></label>
          <label>도착일<input type="date" min={start || today} className="field" value={end} onChange={(e) => setEnd(e.target.value)} /></label>
        </div>}
        <button type="button" onClick={go} disabled={!flexible && !validTravelRange(start, end, today)} className={styles.submit}>
          무료 견적받기
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h19m-7-7 7 7-7 7"/></svg>
        </button>
      </div>
      <Link className={styles.saga} href={sagaSakura.path}>일본 사가현 벚꽃 3색 골프투어 <span aria-hidden="true">›</span></Link>
    </div>
  );
}
