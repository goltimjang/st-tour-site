import { royalEvent, sagaEvent } from "@/data/tour-events";
import Image from "next/image";
import Link from "next/link";
import { sagaSakura as saga } from "@/data/saga-sakura";
import { royalcc } from "@/data/royalcc";
import styles from "./TourEvents.module.css";

export default function TourEvents({ onHome = false }: { onHome?: boolean }) {
  const Title = onHome ? "h3" : "h2";
  return <div className={styles.list} data-home={onHome}>
    <Link href={sagaEvent.href} className={styles.feature}>
      <div className={styles.course}>
        <Image src={saga.courses[1].image} alt={saga.courses[1].caption} fill
          sizes="(max-width: 740px) 100vw, (max-width: 1152px) 54vw, 600px" preload={!onHome} />
      </div>
      <div className={styles.copy}>
        <span className={styles.active}>{sagaEvent.status}</span>
        <Title>일본 사가현 벚꽃<br />3색 골프투어</Title>
        <p>{saga.date}</p>
        <p>{saga.duration} · 청주·인천 출발 · 54홀</p>
        <span className={styles.action}>여행 일정 보기 <span aria-hidden="true">→</span></span>
      </div>
    </Link>
    <Link href={royalEvent.href} className={styles.past}>
      <Image src="/events/royalcc-2026-group.webp" width={900} height={448} alt="로얄CC 클럽 페스티벌 참가자 단체 사진" />
      <div>
        <span className={styles.closed}>{royalEvent.status}</span>
        <Title>{royalcc.title}</Title>
        <p>{royalcc.date}</p>
      </div>
      <span className={styles.action}>대회 현장 보기 <span aria-hidden="true">→</span></span>
    </Link>
  </div>;
}
