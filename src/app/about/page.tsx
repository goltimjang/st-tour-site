import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import SectionNav from "./SectionNav";
import Greeting from "./Greeting";
import Brand from "./Brand";
import Group from "./Group";
import History from "./History";
import PosterShelf from "@/components/PosterShelf";
import EventGallery from "@/components/EventGallery";
import styles from "./about.module.css";

const title = "회사소개 | 에스티골프투어와 ST그룹의 이야기";
const description = "세종골프클럽에서 시작한 에스티골프투어의 이야기입니다. 대표 인사말과 불꽃 심벌의 의미, ST그룹의 일곱 브랜드, 연혁과 행사 사진을 소개합니다.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/about/" },
  openGraph: { title, description, url: "/about/", images: ["/og-share-st.jpg"], type: "website", locale: "ko_KR" },
};
const crumbLd = breadcrumbLd([{ name: "회사소개", path: "/about/" }]);
const pageLd = webPageLd(title, "/about/", description);
export default function AboutPage() {
  const c = site.company;
  return <div className={styles.story}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />
    <section className={styles.hero}>
      <Image src="/brand/coast.webp" fill priority alt="" sizes="100vw" />
      <div className={styles.wrap}>
        <h1>세종골프클럽에서<br />시작한 골프여행</h1>
        <p>에스티골프투어는 국내외 골프장 예약부터<br />여행 일정과 대회 준비까지 맡고 있습니다.</p>
      </div>
    </section>
    <SectionNav />
    <Greeting />
    <section className={styles.wrap + " " + styles.record} aria-label="에스티골프투어 운영 실적">
      <dl>
        <div><dt>국내외 골프여행</dt><dd>{site.stats.teams.toLocaleString("ko-KR")}팀</dd></div>
        <div><dt>함께한 골퍼</dt><dd>{site.stats.people}명</dd></div>
        <div><dt>대회 주최·주관</dt><dd>{parseInt(site.stats.tournaments, 10)}회 이상</dd></div>
      </dl>
      <p>에스티골프투어 자체 집계 기준으로, 인원은 한 팀당 4명으로 환산했습니다.</p>
    </section>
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
