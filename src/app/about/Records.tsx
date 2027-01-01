"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";
import styles from "./about.module.css";

const metrics = [
  ["국내외 골프투어", site.stats.teams, "팀"],
  ["함께한 골퍼", site.stats.people, "명"],
  ["대회 주최", site.stats.hosted, "회+"],
  ["대회 주관", site.stats.organized, "회+"],
] as const;
const digits = new Intl.NumberFormat("ko-KR");

export default function Records() {
  const root = useRef<HTMLDListElement>(null);
  useEffect(() => {
    const panel = root.current;
    if (!panel || !window.IntersectionObserver) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const numbers = panel.querySelectorAll("dd b");
    let frame = 0;
    const show = (progress: number) => {
      numbers.forEach((node, i) => {
        node.textContent = digits.format(Math.floor(metrics[i][1] * progress));
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now: number) {
        const t = Math.max(0, Math.min(1, (now - start) / 1450));
        show(1 - (1 - t) ** 3);
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.18 });
    const finish = () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      show(1);
    };
    show(0);
    observer.observe(panel);
    reduced.addEventListener("change", finish);
    return () => { finish(); reduced.removeEventListener("change", finish); };
  }, []);
  return <section className={styles.wrap + " " + styles.record} aria-label="에스티골프투어 운영 실적">
    <dl ref={root}>{metrics.map(([name, value, unit]) => (
      <div key={name}>
        <dt>{name}</dt>
        <dd>
          <span className="sr-only">{name === "함께한 골퍼" && "약 "}{digits.format(value)}{unit}</span>
          <span aria-hidden="true">{name === "함께한 골퍼" && <small>약 </small>}<b>{digits.format(value)}</b><small>{unit}</small></span>
        </dd>
      </div>
    ))}</dl>
  </section>;
}
