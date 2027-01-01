"use client";

import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useRef, useState } from "react";
import { sagaSakura as tour } from "@/data/saga-sakura";
import { winter } from "@/data/songnisan-winter";
import styles from "./HomePromotionPopup.module.css";

const storageKey = `st-home-popup-${tour.slug}`;
const promotions = [
  {
    label: "사가현 벚꽃",
    title: tour.title,
    path: tour.path,
    poster: tour.poster,
    until: Date.parse(`${tour.start}T00:00:00+09:00`),
  },
  {
    label: "속리산CC",
    title: winter.title,
    path: `/booking/${winter.slug}/`,
    poster: { src: winter.preview, width: 1280, height: 1600 },
    until: winter.endsAt,
  },
];

export default function HomePromotionPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [slides, setSlides] = useState<typeof promotions>([]);
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [viewportRef, api] = useEmblaCarousel({ loop: true, watchFocus: false, duration: 30 });

  useEffect(() => {
    if (["#quick-quote", "#quote", "#events", "#event-photos"].includes(window.location.hash)) return;
    try {
      const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Seoul" });
      if (sessionStorage.getItem(storageKey) || localStorage.getItem(storageKey) === today) return;
    } catch {
      // Private browsing can block storage without preventing a visit.
    }
    setSlides(promotions.filter(item => Date.now() < item.until));
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !slides.length) return;
    const previous = document.activeElement;
    dialog.showModal();
    headerRef.current?.focus({ preventScroll: true });
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(media.matches);
    updateMotion();
    media.addEventListener("change", updateMotion);
    return () => {
      media.removeEventListener("change", updateMotion);
      dialog.close();
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [slides]);

  useEffect(() => {
    if (!api) return;
    const sync = () => setSelected(api.selectedScrollSnap());
    const down = () => setDragging(true);
    const up = () => setDragging(false);
    api.on("select", sync).on("reInit", sync).on("pointerDown", down).on("pointerUp", up);
    return () => {
      api.off("select", sync).off("reInit", sync).off("pointerDown", down).off("pointerUp", up);
    };
  }, [api]);

  useEffect(() => {
    if (!api || slides.length < 2 || paused || reduced || dragging) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !dialogRef.current?.querySelector("a:focus")) api.scrollNext();
    }, 5000);
    return () => window.clearInterval(timer);
  }, [api, slides.length, paused, reduced, dragging, selected]);

  function dismiss() {
    try {
      sessionStorage.setItem(storageKey, "closed");
    } catch {
      // Closing must work even without session storage.
    }
    setSlides([]);
  }

  const current = slides[selected];
  if (!current) return null;

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label="골프 행사 안내"
      onCancel={event => { event.preventDefault(); dismiss(); }}
      onClick={event => { if (event.target === event.currentTarget) dismiss(); }}
      onKeyDown={event => {
        if (slides.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        headerRef.current?.focus({ preventScroll: true });
        if (event.key === "ArrowLeft") api?.scrollPrev(reduced);
        else api?.scrollNext(reduced);
      }}
    >
      <header ref={headerRef} tabIndex={-1} className={styles.header}>
        {slides.length > 1 ? (
          <>
            {slides.map((slide, i) => (
              <button key={slide.path} type="button" aria-pressed={selected === i}
                onClick={() => api?.scrollTo(i, reduced)}>
                {slide.label}
              </button>
            ))}
            {!reduced && (
              <button type="button" className={styles.playback} onClick={() => setPaused(value => !value)}
                aria-label={paused ? "자동 재생" : "일시 정지"}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d={paused ? "M4 2 14 8 4 14Z" : "M3 2h3v12H3zm7 0h3v12h-3z"} />
                </svg>
              </button>
            )}
          </>
        ) : <h2>{current.title}</h2>}
        <button type="button" className={styles.close} onClick={dismiss} aria-label="행사 팝업 닫기">닫기 ×</button>
      </header>
      <div ref={viewportRef} className={styles.viewport}
        style={{ aspectRatio: `${current.poster.width} / ${current.poster.height}` }}>
        <div className={styles.track}>
          {slides.map((slide, i) => (
            <Link key={slide.path} href={slide.path} onNavigate={dismiss} className={styles.posterLink}
              tabIndex={i === selected ? 0 : -1} aria-hidden={i !== selected}
              aria-label={`${slide.title} 상세 보기`} prefetch={false}>
              <Image {...slide.poster} alt={`${slide.title} 포스터`} loading="eager" className={styles.poster} />
            </Link>
          ))}
        </div>
      </div>
    </dialog>
  );
}
