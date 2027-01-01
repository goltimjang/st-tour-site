import Image from "next/image";
import GroupPhotos, { GroupPhoto } from "./GroupPhotos";
import styles from "./about.module.css";

const family = [
  ["tour", "ST골프투어", "국내외 골프여행을 기획하고 골프장과 숙소를 예약합니다. 아마추어 골프대회와 클럽 페스티벌도 엽니다.", 356],
  ["callaway", "ST캘러웨이스크린골프 장군점", "세종시 장군면에서 스크린골프장을 운영하고 동호회 대회를 엽니다.", 747],
  ["friends", "ST프렌즈스크린골프 나성점", "세종시 나성동에서 친구, 가족과 함께 라운드를 즐길 수 있는 스크린골프장을 운영합니다.", 694],
  ["academy-gdr", "ST 에스티골프아카데미 GDR세종점", "세종 캠퍼스타운에서 개인 연습과 프로 레슨을 함께할 수 있는 골프아카데미를 운영합니다.", 846],
  ["goltimjang", "ST골팀장", "골프 매장 운영과 마케팅을 돕고, 매장 인수와 양도에 필요한 정보를 제공합니다.", 307],
  ["adworks", "ST애드웍스", "매장과 행사를 알리는 광고를 기획하고 홍보물을 제작합니다.", 358],
  ["realty", "ST공인중개사사무소", "매장 입지를 함께 검토하고 부동산 매매와 임대차 계약을 중개합니다.", 570],
] as const;

export default function Group() {
  return (
    <section id="group" className={styles.wrap + " " + styles.group}>
      <div className={styles.groupLead}>
        <div>
          <h2>ST의 일곱 브랜드</h2>
          <p>골프를 즐기는 분들과 골프장을 운영하는 분들 곁에서 일곱 브랜드가 각자의 역할을 맡고 있습니다.</p>
        </div>
        <GroupPhotos />
      </div>
      <div data-brands="">
        {[family.slice(0, 1), family.slice(1, 4), family.slice(4)].map((brands, i) => (
          <div key={brands[0][0]}>
            <GroupPhoto index={i} />
            <ul>{brands.map(([logo, name, role, width]) => <li key={logo}>
              <Image src={`/brand/${logo}.svg`} width={width} height={108} alt={name} />
              <p>{role}</p>
            </li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}
