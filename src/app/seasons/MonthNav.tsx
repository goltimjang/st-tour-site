"use client";

import { useKoreaDate } from "@/lib/useKoreaDate";
import styles from "@/components/Tour.module.css";

export default function MonthNav() {
  const current = Number(useKoreaDate().slice(5, 7));
  return (
    <nav className={styles.months} aria-label="월 선택">
      {Array.from({length: 12}, (_, i) => i + 1).map(month => (
        <a key={month} href={`#m${month}`} aria-current={current === month ? "date" : undefined}>
          {month}월
          {current === month && <span className="text-xs">이번 달</span>}
        </a>
      ))}
    </nav>
  );
}
