import Image from "next/image";
import { site } from "@/data/site";
import styles from "./about.module.css";

export default function Greeting() {
  const c = site.company;
  return (
    <section id="greeting" className={styles.wrap + " " + styles.greeting}>
      <h2>대표 인사말</h2>
      <Image src="/brand/ceo-office-07ebb94e.jpg" alt={`에스티골프투어 ${c.ceo} 대표`} width={1599} height={2000} />
      <div className={styles.letter}>
        <p>좋은 스코어만큼이나 반가운 건 라운드를 마치고 듣는 <span>“우리 다음엔 언제 또 칠까요?”</span>라는 한마디입니다.</p>
        <p>2015년 세종토탈골프클럽을 만들고 회원들과 함께 갈 골프장을 고르며 여행을 준비했습니다. 그 경험을 바탕으로 {c.since}년 에스티골프투어를 설립했습니다. 이제는 가까운 곳에서 편하게 연습하고 라운드를 즐기실 수 있도록 골프아카데미와 스크린골프장도 운영합니다.</p>
        <p>직접 매장을 운영하다 보니 새로 문을 여는 분들의 고민도 가까이에서 듣게 됐습니다. 어디에 자리를 잡을지, 동네 골퍼들에게 어떻게 매장을 알릴지 함께 고민하며 부동산 중개와 마케팅으로 일의 폭을 넓혔습니다.</p>
        <p>처음 클럽을 잡는 분도, 오랜 친구와 매주 필드에 나서는 분도 다음 라운드를 기다리는 마음은 같을 겁니다. 누구나 그 설렘을 오래 간직하며 즐겁게 골프를 칠 수 있도록 하겠습니다.</p>
        <p>고맙습니다.</p>
        <div className={styles.name}>에스티골프투어 대표 <strong>{c.ceo}</strong></div>
      </div>
    </section>
  );
}
