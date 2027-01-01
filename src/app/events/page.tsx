import type { Metadata } from "next";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import { sagaSakura } from "@/data/saga-sakura";
import TourEvents from "@/components/TourEvents";
import scale from "../scale.module.css";

const title = "에스티행사";
const path = "/events/";
const description = "진행 중인 일본 사가현 벚꽃 3색 골프투어 일정과 종료된 베트남 로얄CC 클럽 페스티벌 현장 사진을 확인하세요.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { title, description, url: path, images: [sagaSakura.shareImage] },
};

export default function EventsPage() {
  return <div className={scale.scale + " mx-auto max-w-6xl px-5 py-[var(--space)]"}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd(title, path, description)) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: title, path }])) }} />
    <h1 className="headline text-royal text-[length:var(--title)] mb-[var(--block)]">{title}</h1>
    <TourEvents />
  </div>;
}
