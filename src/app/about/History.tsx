"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./about.module.css";

// ST GROUP 주요연혁·핵심연혁 (2026.12). 동호회 창설과 여행사 설립은 별개입니다.
const chapters = [
  {
    period: "2015 ~ 2019", title: "세종에서 시작한 골프 모임",
    photo: "/images/hero.jpg", width: 1920, height: 1072, caption: "",
    years: [
      [2015, "세종시 토탈 골프 동호회 창설", "첫 정기 월례회 개최, 제주 골프투어 진행"],
      [2016, "중국 하이난 골프투어 진행", "네이버 카페 회원 500명 돌파"],
      [2018, "에스티투어 설립", "골프클럽 전용 앱 개발 시작"],
      [2019, "네이버 카페 회원 1,000명 돌파", "세종토탈골프클럽으로 명칭 변경"],
    ],
  }, {
    period: "2020 ~ 2023", title: "우리 손으로 연 골프대회",
    photo: "/events/e01.webp", width: 1180, height: 640, caption: "제2회 ST TOUR 아마추어 골프대회",
    years: [
      [2020, "세종토탈골프클럽 전용 앱 출시", "네이버 카페 회원 2,000명 돌파"],
      [2021, "골프장 제휴로 부킹 사업 확대"],
      [2022, "제1회 ST골프 아마추어 상금 골프대회 개최", "베트남 호이아나 골프투어 진행"],
      [2023, "말레이시아·일본·베트남 골프투어 진행", "제2회 ST TOUR 아마추어 골프대회 개최", "제1회 청인 아마추어 골프 상금대회 주관", "캐디 구인·구직 플랫폼 ‘캐디와우’ 출시 및 양수도 계약 체결"],
    ],
  }, {
    period: "2024 ~ 2025", title: "스크린골프장 운영과 마케팅",
    photo: "/events/e10.webp", width: 1137, height: 640, caption: "제2회 청인 아마추어 골프 상금대회",
    years: [
      [2024, "에스티공인중개사사무소 개업", "제2회 청인 아마추어 골프 상금대회 주관", "제3회 ST TOUR 아마추어 골프대회 개최", "에스티투어 네이버 밴드 개설", "캘러웨이스크린 세종점 운영 시작"],
      [2025, "지역 커뮤니티 ‘세종인’ 개설", "골프장 운영·마케팅 브랜드 ‘골팀장’ 출범", "캘러웨이스크린 세종점 인수 및 직영 전환"],
    ],
  }, {
    period: "2026", title: "베트남에서 열린 클럽 페스티벌",
    photo: "/events/royalcc-2026-group.webp", width: 900, height: 448, caption: "베트남 로얄CC 클럽 페스티벌",
    years: [
      [2026, "프렌즈스크린 나성점 운영 시작", "세종스크린골프 챔피언십 개최", "레이캐슬CC에서 이틀간 200팀 규모 행사 운영", "아너스금융서비스 스크린골프 상금대회 운영 대행", "더힐 클럽 페스티벌 개최, 한 달간 600팀 이상 모집", "에스티투어 밴드 회원 2,000명 돌파", "하노이 월드 스크린골프 페스티벌 개최", "국내외 골프여행·부킹 홈페이지 개설", "세종 캠퍼스타운 GDR골프아카데미 운영 확정", "베트남 로얄CC 클럽 페스티벌 개최", "골팀장에 골프 매장 양도양수·업체 홍보 기능 도입", "ST그룹 통합 로고와 브랜드 가이드 확정"],
    ],
  },
] as const;

export default function History() {
  const timeline = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const root = timeline.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const groups = Array.from(root.querySelectorAll<HTMLElement>("[data-era]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = Math.max(185, window.innerHeight * .38);
      const index = groups.filter(group => group.getBoundingClientRect().top <= line).length - 1;
      setActive(Math.max(0, index));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // All years are readable even if scripts or animations are unavailable.
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add(styles.arrived);
        reveal.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -7%" });
    root.querySelectorAll("li, figure, h4").forEach(row => reveal.observe(row));
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      reveal.disconnect();
    };
  }, []);
  return <section className={styles.history} id="history" aria-labelledby="history-heading">
    <div className={styles.historyIntro}>
      <Image src="/events/royalcc-2026-trophy-large.webp" alt="2026년 로얄CC 클럽 페스티벌 시상식" width={2160} height={1251} />
      <div className={styles.wrap}>
        <p className={styles.eyebrow} lang="en">ST Group History</p>
        <h2 id="history-heading">ST그룹이 걸어온 길</h2>
        <p>2015년, 세종의 작은 골프 모임에서 시작했습니다.</p>
      </div>
    </div>
    <nav className={styles.periods} aria-label="시기별 연혁">
      <div className={styles.wrap}>
        {chapters.map((c, i) => <a key={c.period} href={"#history-" + c.years[0][0]}
          aria-current={active === i ? "location" : undefined}>{c.period.replace(" ~ ", " – ")}</a>)}
      </div>
    </nav>
    <div ref={timeline}>
      {chapters.map(c => {
        const [start, end] = c.period.split(" ~ ");
        return <article key={start} id={"history-" + start} data-era={c.period} className={styles.chapter}>
          <div className={styles.wrap}>
            <div className={styles.chapterLead}>
              <h3>
                <span className={styles.dates}>{start}{end && <span>–&thinsp;{end}</span>}</span>
                {c.title}
              </h3>
              <figure>
                <Image src={c.photo} alt="" width={c.width} height={c.height} />
                {c.caption && <figcaption>{c.caption}</figcaption>}
              </figure>
            </div>
            <div className={styles.log}>
              {c.years.map(([year, ...events]) => <div className={styles.year} key={year}>
                <h4>{year}</h4>
                <ul>{events.map((event, i) => <li key={event} style={{ animationDelay: Math.min(i, 4) * 65 + "ms" }}>{event}</li>)}</ul>
              </div>)}
            </div>
          </div>
        </article>;
      })}
    </div>
  </section>;
}
