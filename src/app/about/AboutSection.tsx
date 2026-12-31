import type { Metadata } from "next";
import { aboutLinks, aboutPages } from "@/data/about";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import SectionHero from "./SectionHero";
import styles from "./about.module.css";

type Section = keyof typeof aboutPages;

const descriptions: Record<Section, string> = {
  greeting: "에스티골프투어 대표가 세종골프클럽에서 회원들과 골프여행을 시작한 이야기와 여행 일정을 짤 때 살피는 것들을 들려드립니다.",
  brand: "ST그룹의 불꽃 심벌과 에스티골프투어 로고, 로열 네이비와 플레임 레드에 담긴 의미를 소개합니다.",
  group: "골프여행과 스크린골프장 운영, 골프 아카데미, 마케팅과 부동산까지 ST그룹의 일곱 브랜드를 소개합니다.",
  history: "2015년 세종골프클럽에서 열린 첫 월례회부터 에스티투어 설립과 국내외 골프대회까지, ST그룹의 연혁과 행사 사진을 소개합니다.",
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
