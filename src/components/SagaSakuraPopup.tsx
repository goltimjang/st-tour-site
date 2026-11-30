"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { sagaSakura as tour } from "@/data/saga-sakura";
import styles from "./SagaSakuraPopup.module.css";

const storageKey = `st-home-popup-${tour.slug}`;
const departureTime = Date.parse(`${tour.start}T00:00:00+09:00`);

function todayInKorea() {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
}

export default function SagaSakuraPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const [hideToday, setHideToday] = useState(false);

  function dismiss() {
    try {
      if (hideToday) localStorage.setItem(storageKey, todayInKorea());
      sessionStorage.setItem(storageKey, "closed");
    } catch {
      // Keep the close action available when browser storage is blocked.
    }
    dialogRef.current?.close();
    previousFocus.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (["#quick-quote", "#quote"].includes(window.location.hash)) return;
    if (Date.now() >= departureTime) return;
    try {
      if (sessionStorage.getItem(storageKey) || localStorage.getItem(storageKey) === todayInKorea()) return;
    } catch {
      // The popup can still be dismissed without browser storage.
    }
    const dialog = dialogRef.current;
    previousFocus.current = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    titleRef.current?.focus({ preventScroll: true });
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="saga-popup-title"
      onCancel={event => {
        event.preventDefault();
        dismiss();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div>
        <header className={styles.header}>
          <h2 ref={titleRef} tabIndex={-1} id="saga-popup-title">{tour.title}</h2>
          <button type="button" onClick={dismiss} aria-label="사가현 투어 팝업 닫기">닫기 ×</button>
        </header>
        <Image
          {...tour.poster}
          alt={`${tour.title} 포스터. 2027년 3월 28~31일, 청주·인천 출발.`}
          className={styles.poster}
          sizes="(max-width: 480px) calc(100vw - 24px), 440px"
        />
        <div className={styles.actions}>
          <p className={styles.priceNote}><strong>{tour.priceLabel}</strong> · 왕복 항공 포함 1인 {tour.price}<br />{tour.priceDisclaimer}</p>
          <Link href={tour.path} onClick={dismiss} className={styles.detailsLink}>사가현 벚꽃투어 상세 보기</Link>
          <label>
            <input type="checkbox" checked={hideToday} onChange={event => setHideToday(event.target.checked)} />
            오늘 하루 보지 않기
          </label>
        </div>
      </div>
    </dialog>
  );
}
