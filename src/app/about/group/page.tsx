import Image from "next/image";
import AboutSection, { sectionMetadata } from "../AboutSection";
import styles from "../about.module.css";

export const metadata = sectionMetadata("group");

const family = [
  ["tour", "ST골프투어", "국내외 골프여행 기획, 티타임 예약과 대회 운영", 356],
  ["callaway", "ST캘러웨이스크린골프 장군점", "스크린골프 매장 직영과 동호회 대회 운영", 747],
  ["friends", "ST프렌즈스크린골프 나성점", "스크린골프 매장 운영과 지역 골프 행사", 694],
  ["gdr", "ST지디알골프아카데미 세종점", "골프 연습과 레슨을 위한 아카데미", 745],
  ["goltimjang", "ST골팀장", "골프 매장 운영·마케팅과 매장 양도양수 정보 제공", 307],
  ["adworks", "ST애드웍스", "광고 기획과 홍보 콘텐츠 제작", 358],
  ["realty", "ST공인중개사사무소", "부동산 매매·임대차 중개와 상담", 570],
] as const;

export default function GroupPage() {
  return <AboutSection section="group">
    <section id="group" className={styles.wrap + " " + styles.group}>
      <h1>ST그룹의 일곱 브랜드</h1>
      <p>골프를 배우는 연습장부터 함께 떠나는 여행까지, ST그룹이 하는 일을 소개합니다.</p>
      <ul>{family.map(([logo, name, role, width]) => <li key={logo}>
        <Image src={`/brand/${logo}.svg`} width={width} height={108} alt={name} />
        <p>{role}</p>
      </li>)}</ul>
    </section>
  </AboutSection>;
}
