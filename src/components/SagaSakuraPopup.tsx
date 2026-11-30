"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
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

  function dismiss() {
    try {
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
      // Honor any same-day suppression saved before the checkbox was removed.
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
        <Link href={tour.path} onNavigate={dismiss} className={styles.posterLink} aria-label={`${tour.title} 상세 보기`}>
          <Image
            {...tour.poster}
            alt={`${tour.title} 포스터. 2027년 3월 28~31일, 청주·인천 출발.`}
            className={styles.poster}
            sizes="(max-width: 480px) calc(100vw - 24px), 440px"
          />
        </Link>
      </div>
    </dialog>
  );
}
