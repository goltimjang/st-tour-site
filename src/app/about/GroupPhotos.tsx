"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./about.module.css";

const photos = [
  ["/events/e01.webp", "제2회 ST골프 아마추어 상금대회"],
  ["/events/e02.webp", "더힐 클럽 페스티벌"],
  ["/events/royalcc-2026-group.webp", "하노이 로얄CC 클럽 페스티벌"],
] as const;

export default function GroupPhotos() {
  const gallery = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const node = gallery.current;
    const group = node?.closest("section");
    if (!node || !group) return;
    const list = group.querySelector("ul")!;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = list.getBoundingClientRect();
      const { bottom } = node.getBoundingClientRect();
      const mobile = getComputedStyle(node).position === "sticky";
      // Follow the part of the list below the photo on phones, alongside it on desktop.
      const line = mobile ? bottom + Math.min(125, (innerHeight - bottom) / 2)
        : Math.min(innerHeight * .4, 335);
      const range = mobile ? height : height * .88;
      const position = Math.max(0, Math.min(.999, (line - top) / range));
      setIndex(Math.floor(position * photos.length));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        schedule();
        window.addEventListener("scroll", schedule, { passive: true });
      } else window.removeEventListener("scroll", schedule);
    });
    observer.observe(group);
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div className={styles.gallery} ref={gallery}>
    <div className={styles.frames}>
      {photos.map(([src, caption], i) => (
        <Image key={src} src={src} alt={caption + " 단체 사진"} aria-hidden={i !== index}
          fill sizes="(max-width: 760px) 100vw, 456px" />
      ))}
    </div>
    <div className={styles.caption}>
      <span>{photos[index][1]}</span>
      <span aria-hidden="true">{photos.map(([src], i) => <i key={src} data-active={i === index} />)}</span>
    </div>
  </div>;
}
