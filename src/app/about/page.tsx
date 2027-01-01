import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import SectionNav from "./SectionNav";
import Greeting from "./Greeting";
import Records from "./Records";
import Brand from "./Brand";
import Group from "./Group";
import History from "./History";
import PosterShelf from "@/components/PosterShelf";
import EventGallery from "@/components/EventGallery";
import styles from "./about.module.css";

const title = "회사소개 | 에스티골프투어";
const description = "2015년 세종토탈골프클럽에서 시작한 ST는 골프여행과 대회, 스크린골프장과 아카데미 운영, 부동산 중개와 마케팅을 통해 누구나 즐겁게 골프를 칠 수 있는 세상을 만들어 갑니다.";
export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: "/about/" },
  openGraph: { title, description, url: "/about/", images: ["/brand/coast.webp"], type: "website", locale: "ko_KR" },
};
const crumbLd = breadcrumbLd([{ name: "회사소개", path: "/about/" }]);
const pageLd = webPageLd(title, "/about/", description);
export default function AboutPage() {
  const c = site.company;
  return <div className={styles.story}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />
    <section className={styles.hero}>
      <Image src="/brand/coast.webp" alt="바다를 따라 펼쳐진 골프 코스와 하늘을 나는 비행기" fill priority sizes="100vw" />
      <div className={styles.wrap}>
        <h1 className={styles.heroCopy}>모두가 골프를 즐기는 세상,<br /> ST가 만들어 갑니다<span>.</span></h1>
      </div>
    </section>
    <SectionNav />
    <Greeting />
    <Records />
    <Brand />
    <Group />
    <History />
    <section id="posters" className={styles.posters}>
      <div className={styles.wrap}><h2>포스터로 보는 대회와 행사</h2></div>
      <PosterShelf onDark />
    </section>
    <section id="event-photos" className={styles.photos}>
      <div className={styles.wrap}>
        <h2>대회 현장과 시상식</h2>
        <p>사진을 누르면 새 창에서 크게 볼 수 있습니다.</p>
      </div>
      <EventGallery />
    </section>
    <section className={styles.wrap + " " + styles.info}>
      <h2>회사 정보</h2>
      <dl>{[
        ["상호", "에스티투어 (ST TOUR)"], ["대표", c.ceo], ["설립", c.since + "년"], ["사업자등록번호", c.bizNo],
        ["소재지", c.address], ["보증보험", c.insurance], ["대표전화", site.phone], ["상담시간", c.hours],
      ].map(([label, value]) => {
        const note = value.indexOf(" (");
        return <div key={label}>
          <dt>{label}</dt>
          <dd>{note < 0 ? value : <>{value.slice(0, note)} <span>{value.slice(note + 1)}</span></>}</dd>
        </div>;
      })}</dl>
      <div className={styles.links}>
        <a href={site.phoneHref} className="btn btn-royal">전화 상담 {site.phone}</a>
        <Link href="/#quick-quote" className="btn btn-light">맞춤 견적 요청</Link>
        <a href={site.bandUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">밴드 커뮤니티 보기</a>
      </div>
    </section>
  </div>;
}
