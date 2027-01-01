"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./about.module.css";

const years = [
  [2015, "세종토탈골프클럽 창설"],
  [2016, "중국 하이난 골프투어"],
  [2017, "세종토탈골프클럽 회원 500명 돌파"],
  [2018, "에스티골프투어 설립"],
  [2019, "세종토탈골프클럽 회원 1,000명 돌파"],
  [2020, "세종토탈골프클럽 전용 앱 출시"],
  [2021, "골프장 예약 서비스 시작"],
  [2022, "제1회 ST골프 아마추어 상금대회 개최", "베트남 호이아나 단체 골프투어"],
  [2023, "말레이시아·일본·베트남 골프투어", "제1회 청인 아마추어 골프 상금대회 주관", "제2회 에스티골프 아마추어 상금대회 개최", "골프장 서비스 앱 ‘캐디와우’ 출시"],
  [2024, "에스티공인중개사사무소 설립", "제2회 청인 아마추어 골프 상금대회 주관", "제3회 에스티골프 아마추어 상금대회 개최", "에스티골프투어 밴드 개설"],
  [2025, "캘러웨이스크린 세종점 운영", "골프장 운영·마케팅 전문회사 ‘골팀장’ 설립", "프렌즈스크린 나성점 운영"],
  [2026, "더힐 클럽 페스티벌 2026 주관", "아너스 스크린골프 상금대회 주관", "하노이 로얄CC 클럽 페스티벌 2026 주관", "에스티투어 밴드 회원 2,000명 돌파", "에스티골프아카데미 GDR세종점 운영", "에스티골프투어 홈페이지 개설"],
  [2027, "일곱 브랜드를 ST로 통합"],
] as const;

export default function History() {
  const timeline = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const root = timeline.current;
    if (!root) return;
    const rows = Array.from(root.children) as HTMLElement[];
    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = root.getBoundingClientRect();
      const offset = parseFloat(getComputedStyle(root).getPropertyValue("--header"))
        + (innerHeight > 560 ? parseFloat(getComputedStyle(root).getPropertyValue("--nav")) : 0);
      const center = (innerHeight + offset) / 2;
      const edge = Math.min(135, (innerHeight - offset) * .23);
      const boxes = rows.map(row => row.getBoundingClientRect());
      const nearest = boxes.reduce((best, row, i) =>
        Math.abs(row.top - center) < Math.abs(boxes[best].top - center) ? i : best, 0);
      root.style.setProperty("--progress", Math.max(0, Math.min(1, (center - bounds.top) / bounds.height)).toString());
      rows.forEach((row, i) => {
        const { top, bottom } = boxes[i];
        const reveal = Math.max(0, Math.min(1, (innerHeight - top) / edge, (bottom - offset) / edge));
        row.style.setProperty("--reveal", reveal.toFixed(3));
        row.toggleAttribute("data-current", i === nearest);
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        schedule();
        window.addEventListener("scroll", schedule, { passive: true });
      } else window.removeEventListener("scroll", schedule);
    }, { rootMargin: "150px" });
    observer.observe(root);
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <section className={styles.history} id="history" aria-labelledby="history-title">
    <div className={styles.historyHead}>
      <Image src="/brand/history-tee.webp" alt="더힐 홀인원 이벤트 참가자의 티샷" fill sizes="100vw" />
      <div className={styles.wrap}>
        <h2 id="history-title">ST그룹의 역사</h2>
        <p>2015년 세종토탈골프클럽을 시작으로<br />지난 12년간 동네 연습장에서 해외 골프장까지<br />골퍼 여러분과 함께해 왔습니다.</p>
      </div>
    </div>
    <ol className={styles.timeline} ref={timeline}>
      {years.map(([year, ...events]) => (
        <li key={year} id={`history-${year}`} className={styles.year}>
          <div>
            <h3>{year}</h3>
            <ul>{events.map(event => <li key={event}>{event}</li>)}</ul>
          </div>
        </li>
      ))}
    </ol>
  </section>;
}
