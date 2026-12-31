"use client";

import { useEffect, useRef, useState } from "react";
import { aboutLinks } from "@/data/about";
import styles from "./about.module.css";

export default function SectionNav() {
  const bar = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const sections = aboutLinks.map(link => document.getElementById(link.id));
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = Math.max(81, bar.current?.getBoundingClientRect().bottom ?? 0) + 32;
      let index = 0;
      sections.forEach((section, i) => {
        if (section && section.getBoundingClientRect().top <= line) index = i;
      });
      setCurrent(index);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <nav ref={bar} className={styles.jump} aria-label="회사소개 바로가기">
    <div className={styles.wrap}>
      {aboutLinks.map((item, index) => (
        <a key={item.id} href={item.href} aria-current={current === index ? "location" : undefined}>
          {item.label}
        </a>
      ))}
    </div>
  </nav>;
}
