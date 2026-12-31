import type { Metadata } from "next";
import { aboutLinks, aboutPages } from "@/data/about";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import SectionHero from "./SectionHero";
import styles from "./about.module.css";

type Section = keyof typeof aboutPages;

const descriptions: Record<Section, string> = {
  greeting: "에스티골프투어 대표가 세종골프클럽에서 회원들과 골프여행을 시작한 이야기와 여행 일정을 짤 때 살피는 것들을 들려드립니다.",
  brand: "ST그룹의 일곱 브랜드가 함께 쓰는 불꽃 심벌과 두 가지 색, 로열 네이비와 플레임 레드의 의미를 살펴보세요.",
  group: "에스티골프투어와 골팀장 등 ST그룹의 일곱 브랜드가 골프여행, 매장 운영, 레슨, 광고, 부동산 중개 분야에서 맡고 있는 일을 소개합니다.",
  history: "2015년 세종골프클럽의 첫 월례회와 2018년 에스티투어 설립, 국내외 골프대회와 클럽 페스티벌을 연도별 기록과 사진으로 돌아봅니다.",
};

export function sectionMetadata(section: Section): Metadata {
  const { label, href } = aboutPages[section];
  const title = label + " | 에스티골프투어";
  const description = descriptions[section];
  return {
    title, description, alternates: { canonical: href },
    openGraph: { title, description, url: href, images: ["/og-share-st.jpg"], type: "website", locale: "ko_KR" },
  };
}

export default function AboutSection({ section, children }: { section: Section; children: React.ReactNode }) {
  const { label, href } = aboutPages[section];
  const crumbs = breadcrumbLd([{ name: "회사소개", path: "/about/" }, { name: label, path: href }]);
  const page = webPageLd(label + " | 에스티골프투어", href, descriptions[section]);
  return <div className={styles.story}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(page) }} />
    <nav className={styles.jump} aria-label="회사소개 바로가기">
      <div className={styles.wrap}>
        <a href="/about/" className={styles.parent} aria-label="회사소개">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          <span>회사소개</span>
        </a>
        {aboutLinks.map(item => <a key={item.href} href={item.href}
          aria-current={href === item.href ? "page" : undefined}>{item.label}</a>)}
      </div>
    </nav>
    <SectionHero section={section} />
    {children}
  </div>;
}
