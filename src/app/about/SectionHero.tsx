import Image from "next/image";
import type { aboutPages } from "@/data/about";
import styles from "./about.module.css";

const heroes = {
  greeting: {
    title: "대표 인사말",
    message: <>세종골프클럽에서 만난 분들과<br />제주로 골프를 치러 간 게 시작이었습니다.</>,
    image: "/images/domestic.jpg",
    alt: "",
  },
  brand: {
    title: "ST 브랜드",
    message: <>일곱 브랜드의 로고는<br />모두 ST로 시작합니다.</>,
    image: "/brand/st.svg",
    alt: "로열 네이비와 플레임 레드로 표현한 ST 심벌",
  },
  group: {
    title: "그룹 소개",
    message: <>세종에서 스크린골프장을 운영하고 <br />국내외 골프여행과 대회를 기획합니다.</>,
    image: "/events/royalcc-2026-group-large.webp",
    alt: "베트남 로얄CC 클럽 페스티벌에서 함께한 참가자들",
  },
  history: {
    title: "ST그룹의 역사",
    message: <>2015년 세종골프클럽에서 첫 월례회를 열고<br />그해 회원들과 제주로 떠났습니다.</>,
    image: "/brand/history-tee.webp",
    alt: "더힐 홀인원 이벤트에서 티샷을 하는 참가자",
  },
};

export default function SectionHero({ section }: { section: keyof typeof aboutPages }) {
  const { title, message, image, alt } = heroes[section];
  return <div className={styles.masthead} data-section={section}>
    {section === "brand" ? (
      <div className={styles.stationery}>
        <div><Image src={image} alt={alt} width={145} height={108} priority /></div>
      </div>
    ) : (
      <Image className={styles.scenery} src={image} alt={alt} fill priority sizes="100vw" />
    )}
    <div className={styles.wrap}>
      <h1 id={section + "-title"}>{title}</h1>
      <p>{message}</p>
    </div>
  </div>;
}
