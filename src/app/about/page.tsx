import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import PosterShelf from "@/components/PosterShelf";
import EventGallery from "@/components/EventGallery";
import History from "./History";
import styles from "./about.module.css";

const title = "회사소개 | 에스티골프투어와 ST그룹의 이야기";
const description = "세종에서 시작한 골프 모임이 국내외 골프여행과 대회를 준비하는 여행사로 성장했습니다. 에스티골프투어 대표 인사말과 ST그룹의 브랜드, 연혁, 행사 사진을 만나보세요.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/about/" },
  openGraph: { title, description, url: "/about/", images: ["/og-share-st.jpg"], type: "website", locale: "ko_KR" },
};
const crumbLd = breadcrumbLd([{ name: "회사소개", path: "/about/" }]);
const pageLd = webPageLd(title, "/about/", description);
const family = [
  ["tour", "ST골프투어", "국내외 골프여행 기획, 티타임 예약과 대회 운영", 356],
  ["callaway", "ST캘러웨이스크린골프 장군점", "스크린골프 매장 직영과 동호회 대회 운영", 747],
  ["friends", "ST프렌즈스크린골프 나성점", "스크린골프 매장 운영과 지역 골프 행사", 694],
  ["gdr", "ST지디알골프아카데미 세종점", "골프 연습과 레슨을 위한 아카데미", 745],
  ["goltimjang", "ST골팀장", "골프 매장 운영·마케팅과 매장 양도양수 정보 제공", 307],
  ["adworks", "ST애드웍스", "광고 기획과 홍보 콘텐츠 제작", 358],
  ["realty", "ST공인중개사사무소", "부동산 매매·임대차 중개와 상담", 570],
] as const;

export default function AboutPage() {
  const c = site.company;
  return <div className={styles.story}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />
    <section className={styles.hero}>
      <Image src="/brand/coast.webp" fill priority alt="" sizes="100vw" />
      <div className={styles.wrap}>
        <h1>세종의 골프 모임에서<br />세계의 페어웨이로</h1>
        <p>에스티골프투어는 국내외 골프여행과<br />티타임 예약, 골프대회를 준비하는 여행사입니다.</p>
      </div>
    </section>
    <nav className={styles.jump} aria-label="회사소개 바로가기">
      <div className={styles.wrap}>
        <a href="#greeting">대표 인사말</a><a href="#brand">로고 이야기</a><a href="#group">그룹 소개</a>
        <a href="#history">연혁</a><a href="#posters">행사 포스터</a><a href="#event-photos">현장 사진</a>
      </div>
    </nav>
    <section id="greeting" className={styles.wrap + " " + styles.greeting}>
      <Image src="/brand/portrait.jpg" alt={`에스티골프투어 ${c.ceo} 대표`} width={1122} height={1402} />
      <div>
        <h2>함께 떠나는 분들의<br />하루를 먼저 생각합니다.</h2>
        <p>안녕하세요. 에스티골프투어 대표 {c.ceo}입니다.</p>
        <p>2015년 세종에서 시작한 골프 동호회가 저희의 출발점입니다. 첫 월례회에 이어 제주와 중국 하이난으로 함께 라운드를 떠났습니다. 그 경험을 바탕으로 {c.since}년 에스티투어를 설립했습니다.</p>
        <p>첫 해외 라운드에 나서는 두 분과 수십 명이 함께하는 동호회에는 서로 다른 일정이 필요합니다. 이른 티오프 전에 아침 식사가 가능한지, 공항에서 숙소까지 얼마나 걸리는지, 현지에서 따로 낼 비용은 얼마인지 꼼꼼히 살핍니다.</p>
        <p>여행을 다녀오신 뒤 가장 먼저 떠오르는 기억이 좋은 사람들과 함께한 라운드가 되도록 준비하겠습니다.</p>
        <div className={styles.name}>에스티골프투어 대표 <strong>{c.ceo}</strong></div>
      </div>
    </section>
    <section id="brand" className={styles.identity}>
      <div className={styles.wrap}>
        <Image src="/brand/tour-white.svg" width={356} height={108} alt="ST골프투어" />
        <div>
          <h2>ST 위에 피어난 불꽃</h2>
          <p>ST 위로 힘차게 뻗는 불꽃은 새 코스에 도전하는 골퍼의 열정을 닮았습니다. 플레임 레드는 그 설렘을, 불꽃을 받치는 로열 네이비는 여행을 믿고 맡겨주신 분들과의 약속을 상징합니다.</p>
        </div>
      </div>
    </section>
    <section id="group" className={styles.wrap + " " + styles.group}>
      <h2>ST그룹의 일곱 브랜드</h2>
      <p>골프를 배우는 연습장부터 함께 떠나는 여행까지, ST그룹이 하는 일을 소개합니다.</p>
      <ul>{family.map(([logo, name, role, width]) => <li key={logo}>
        <Image src={`/brand/${logo}.svg`} width={width} height={108} alt={name} />
        <p>{role}</p>
      </li>)}</ul>
    </section>
    <History />
    <section className={styles.wrap + " " + styles.record} aria-label="에스티골프투어 운영 실적">
      <dl>
        <div><dt>국내외 골프여행</dt><dd>{site.stats.teams.toLocaleString("ko-KR")}팀</dd></div>
        <div><dt>함께한 골퍼</dt><dd>{site.stats.people} 명</dd></div>
        <div><dt>대회 주최·주관</dt><dd>{parseInt(site.stats.tournaments, 10)}회 이상</dd></div>
      </dl>
      <p>에스티골프투어 자체 집계 기준으로, 인원은 한 팀당 4명으로 환산했습니다.</p>
    </section>
    <section id="posters" className={styles.posters}>
      <div className={styles.wrap}><h2>골프대회와 시즌 행사</h2></div>
      <PosterShelf onDark />
    </section>
    <section id="event-photos" className={styles.photos}>
      <div className={styles.wrap}>
        <h2>함께한 라운드의 기록</h2>
        <p>행사 사진을 누르면 큰 화면으로 보실 수 있습니다.</p>
      </div>
      <EventGallery />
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
