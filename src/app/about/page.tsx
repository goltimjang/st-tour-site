import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import { aboutLinks } from "@/data/about";
import LegacyLinks from "./LegacyLinks";
import styles from "./about.module.css";

const title = "회사소개 | 에스티골프투어와 ST그룹의 이야기";
const description = "세종에서 시작한 골프 모임이 국내외 골프여행과 대회를 준비하는 여행사로 성장했습니다. 에스티골프투어 대표 인사말과 ST그룹의 브랜드, 연혁, 행사 사진을 만나보세요.";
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
    <LegacyLinks />
    <section className={styles.hero}>
      <Image src="/brand/coast.webp" fill priority alt="" sizes="100vw" />
      <div className={styles.wrap}>
        <h1>세종의 골프 모임에서<br />세계의 페어웨이로</h1>
        <p>에스티골프투어는 국내외 골프여행과<br />티타임 예약, 골프대회를 준비하는 여행사입니다.</p>
      </div>
    </section>
    <nav className={styles.directory} aria-label="회사소개 바로가기">
      <div className={styles.wrap}>
        {aboutLinks.map(item => <a key={item.href} href={item.href}>
          {item.label}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M4 12h16m-7-7 7 7-7 7" />
          </svg>
        </a>)}
      </div>
    </nav>
    <section className={styles.wrap + " " + styles.record} aria-label="에스티골프투어 운영 실적">
      <dl>
        <div><dt>국내외 골프여행</dt><dd>{site.stats.teams.toLocaleString("ko-KR")}팀</dd></div>
        <div><dt>함께한 골퍼</dt><dd>{site.stats.people} 명</dd></div>
        <div><dt>대회 주최·주관</dt><dd>{parseInt(site.stats.tournaments, 10)}회 이상</dd></div>
      </dl>
      <p>에스티골프투어 자체 집계 기준으로, 인원은 한 팀당 4명으로 환산했습니다.</p>
    </section>
    <section className={styles.wrap + " " + styles.info}>
      <h2>회사 정보</h2>
      <dl>{[
        ["상호", "에스티투어 (ST TOUR)"], ["대표", c.ceo], ["설립", c.since + "년"], ["사업자등록번호", c.bizNo],
        ["소재지", c.address], ["보증보험", c.insurance], ["대표전화", site.phone], ["상담시간", c.hours],
      ].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <div className={styles.links}>
        <a href={site.phoneHref} className="btn btn-royal">전화 상담 {site.phone}</a>
        <Link href="/#quick-quote" className="btn btn-light">맞춤 견적 요청</Link>
        <a href={site.bandUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">밴드 커뮤니티 보기</a>
      </div>
    </section>
  </div>;
}
