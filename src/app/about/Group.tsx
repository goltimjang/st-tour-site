import Image from "next/image";
import styles from "./about.module.css";

const family = [
  ["tour", "ST골프투어", "국내외 골프여행 일정을 짜고 티타임을 예약합니다. 골프대회도 기획부터 현장 운영까지 맡습니다.", 356],
  ["callaway", "ST캘러웨이스크린골프 장군점", "ST그룹이 직접 운영하는 매장입니다. 동호회별 스크린골프 대회도 이곳에서 열립니다.", 747],
  ["friends", "ST프렌즈스크린골프 나성점", "세종 나성동에서 스크린골프장을 운영하며 지역 골퍼들을 위한 행사를 엽니다.", 694],
  ["gdr", "ST지디알골프아카데미 세종점", "세종 캠퍼스타운의 골프 연습과 레슨 전문 아카데미입니다.", 745],
  ["goltimjang", "ST골팀장", "골프 매장의 운영과 홍보를 돕고, 매장을 인수하거나 양도하려는 분들께 관련 정보를 안내합니다.", 307],
  ["adworks", "ST애드웍스", "매장과 행사를 알리는 광고를 기획하고 홍보물을 제작합니다.", 358],
  ["realty", "ST공인중개사사무소", "부동산 매매와 임대차를 상담하고 거래를 중개합니다.", 570],
] as const;

export default function Group() {
  return (
    <section id="group" className={styles.wrap + " " + styles.group}>
      <div className={styles.groupLead}>
        <h2>ST그룹의 일곱 브랜드</h2>
        <p>골프여행과 대회 운영으로 시작해 골프 교육, 매장 운영과 홍보, 부동산 중개로 사업을 넓혀 왔습니다.</p>
        <Image src="/events/royalcc-2026-group.webp" width={900} height={448}
          alt="베트남 로얄CC 클럽 페스티벌에 함께한 참가자들" />
      </div>
      <ul>{family.map(([logo, name, role, width]) => <li key={logo}>
        <Image src={`/brand/${logo}.svg`} width={width} height={108} alt={name} />
        <p>{role}</p>
      </li>)}</ul>
    </section>
  );
}
