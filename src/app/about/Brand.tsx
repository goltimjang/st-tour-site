"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./about.module.css";

export default function Brand() {
  const [dark, setDark] = useState(false);
  return <section id="brand" aria-labelledby="brand-heading" className={styles.brand}>
    <div className={styles.brandIntro}>
      <div className={styles.wrap}>
        <div>
          <p className={styles.eyebrow} lang="en">ST Group CI</p>
          <h2 id="brand-heading">ST의 불꽃에 담은 약속</h2>
          <p className={styles.meaning}>처음 공이 똑바로 날아간 날의 기쁨, 동반자의 멋진 샷에 함께 환호하는 순간. T 위로 피어오르는 불꽃은 한 사람의 즐거움이 동반자에게 번지는 모습을 담고 있습니다.</p>
          <p className={styles.meaning}>ST그룹의 일곱 브랜드는 이 불꽃을 함께 씁니다. 누구나 즐겁게 골프를 칠 수 있는 세상을 만들겠다는 약속입니다.</p>
        </div>
        <div className={styles.symbol}>
          <Image src="/brand/st.svg" width={145} height={108} alt="ST그룹의 불꽃 심벌" />
        </div>
      </div>
    </div>
    <div className={styles.wrap + " " + styles.guide}>
      <div>
        <h3>에스티골프투어 로고</h3>
        <div className={styles.preview} data-dark={dark}>
          <Image hidden={dark} src="/brand/tour.svg" width={356} height={108} alt="ST골프투어" />
          <Image hidden={!dark} loading="eager" src="/brand/tour-white.svg" width={356} height={108} alt="ST골프투어" />
          <div role="group" aria-label="로고 배경 선택">
            <button type="button" aria-pressed={!dark} onClick={() => setDark(false)}>밝은 배경</button>
            <button type="button" aria-pressed={dark} onClick={() => setDark(true)}>어두운 배경</button>
          </div>
        </div>
      </div>
      <div>
        <h3>ST의 두 가지 색</h3>
        <dl className={styles.palette}>
          <div>
            <dt>로열 네이비 <span>#0B3B82</span></dt>
            <dd>처음 배울 때부터 필드에 나서는 날까지, 언제든 믿고 찾을 수 있는 동반자를 뜻합니다.</dd>
          </div>
          <div>
            <dt>플레임 레드 <span>#F32D26</span></dt>
            <dd>첫 티샷을 앞둔 설렘과 함께 치는 즐거움을 담았습니다.</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>;
}
