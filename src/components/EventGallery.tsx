import Image from "next/image";
import eventsData from "@/data/events.json";
import styles from "./EventGallery.module.css";
import AutoCarousel from "@/components/AutoCarousel";

export default function EventGallery({ royalOnly = false, archive = false }: { royalOnly?: boolean; archive?: boolean }) {
  const photos = royalOnly ? eventsData.filter(p => p.event === "royalcc-2026") : eventsData;
  const cards = photos.map(p => (
    <figure key={p.src} className={archive ? "h-full overflow-hidden" : "h-full rounded-2xl overflow-hidden border border-line bg-white"}>
      <a href={p.full ?? p.src} target="_blank" rel="noopener noreferrer"
        aria-label={`${p.caption} 크게 보기 (새 창)`}
        className="block cursor-zoom-in focus-visible:!outline-offset-[-4px]">
        <Image src={p.src} alt={p.caption} width={p.w} height={p.h}
          style={archive ? { aspectRatio: `${p.w} / ${p.h}` } : undefined}
          className={p.full ? "w-full h-auto" : "w-full aspect-[3/2] object-cover"}
          sizes="(max-width: 639px) 85vw, 370px" />
      </a>
      <figcaption className="p-4 text-sm font-semibold">{p.caption}</figcaption>
    </figure>
  ));
  return (
    <div className={`mx-auto max-w-6xl px-5${archive ? " " + styles.archive : ""}`}>
      {royalOnly ? <div className="grid gap-5 md:grid-cols-3">{cards}</div>
        : <AutoCarousel label="실제 대회 현장 사진" variant={archive ? "archive" : "cards"}>{cards}</AutoCarousel>}
    </div>
  );
}
