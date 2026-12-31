import Image from "next/image";
import { site } from "@/data/site";
import AboutSection, { sectionMetadata } from "../AboutSection";
import styles from "../about.module.css";

export const metadata = sectionMetadata("greeting");

export default function GreetingPage() {
  const c = site.company;
  return <AboutSection section="greeting">
    <section id="greeting" className={styles.wrap + " " + styles.greeting}>
      <Image src="/brand/ceo-office.webp" alt={`에스티골프투어 ${c.ceo} 대표`} width={1599} height={2000} />
      <div>
        <p className={styles.eyebrow}>에스티골프투어 대표 {c.ceo}</p>
        <h2>함께 떠나는 분들의<br />하루를 먼저 생각합니다.</h2>
        <p>안녕하세요. 에스티골프투어를 찾아주셔서 감사합니다.</p>
        <p>2015년 세종에서 시작한 골프 동호회가 저희의 출발점입니다. 첫 월례회에 이어 제주와 중국 하이난으로 함께 라운드를 떠났습니다. 그 경험을 바탕으로 {c.since}년 에스티투어를 설립했습니다.</p>
        <p>첫 해외 라운드에 나서는 두 분과 수십 명이 함께하는 동호회에는 서로 다른 일정이 필요합니다. 이른 티오프 전에 아침 식사가 가능한지, 공항에서 숙소까지 얼마나 걸리는지, 현지에서 따로 낼 비용은 얼마인지 꼼꼼히 살핍니다.</p>
        <p>여행을 다녀오신 뒤 가장 먼저 떠오르는 기억이 좋은 사람들과 함께한 라운드가 되도록 준비하겠습니다.</p>
        <div className={styles.name}>에스티골프투어 대표 <strong>{c.ceo}</strong></div>
      </div>
    </section>
  </AboutSection>;
}
