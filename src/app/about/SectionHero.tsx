import Image from "next/image";
import type { aboutPages } from "@/data/about";
import styles from "./about.module.css";

const heroes = {
  greeting: {
    title: "대표 인사말",
    message: <>좋은 사람과 함께한 라운드가<br />여행이 끝난 뒤에도 오래도록 기억되길 바랍니다.</>,
    image: "/images/domestic.jpg",
    alt: "",
  },
  brand: {
    title: "ST 브랜드",
    message: <>골퍼의 열정과 고객을 향한 약속을<br />두 가지 색에 담았습니다.</>,
    image: "/brand/st.svg",
    alt: "로열 네이비와 플레임 레드로 표현한 ST 심벌",
  },
  group: {
    title: "그룹 소개",
    message: <>첫 레슨부터 해외 라운드까지, <br />ST그룹의 일곱 브랜드가 함께합니다.</>,
    image: "/events/royalcc-2026-group-large.webp",
    alt: "베트남 로얄CC 클럽 페스티벌에서 함께한 참가자들",
  },
  history: {
    title: "ST그룹의 역사",
    message: <>2015년 세종에서 함께한 첫 월례회가<br />국내외 골프여행과 대회의 시작이었습니다.</>,
    image: "/brand/history-tee.webp",
    alt: "더힐 골프대회에서 티샷을 하는 참가자",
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
