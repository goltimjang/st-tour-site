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
        <p className={styles.eyebrow}>에스티골프투어 대표</p>
        <h2>반갑습니다.<br />{c.ceo}입니다.</h2>
        <p>2015년 세종골프클럽에서 첫 월례회를 열었습니다. 그해에는 회원들과 제주로, 이듬해에는 중국 하이난으로 골프를 치러 갔습니다. 회원들과 함께 갈 골프장을 고르고 숙소와 티타임을 알아보다 보니 어느새 그게 제 일이 됐습니다. 그렇게 {c.since}년 에스티투어를 세웠습니다.</p>
        <p>같은 아침 7시 티오프라도 숙소가 어디냐에 따라 일어나는 시간이 달라집니다. 그래서 저는 일정을 짤 때 호텔에서 골프장까지 얼마나 걸리는지, 출발 전에 아침은 드실 수 있는지부터 확인합니다.</p>
        <p>가고 싶은 골프장이 있으시면 누구와 함께 가시는지, 하루에 몇 홀을 치고 싶으신지도 말씀해 주세요. 이동 시간과 현지에서 따로 내실 비용까지 미리 알려드리겠습니다.</p>
        <p>필드에서 뵙겠습니다. 감사합니다.</p>
        <div className={styles.name}>에스티골프투어 대표 <strong>{c.ceo}</strong></div>
      </div>
    </section>
  </AboutSection>;
}
