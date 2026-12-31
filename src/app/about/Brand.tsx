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
          <p className={styles.eyebrow} lang="en">ST Brand Identity</p>
          <h2 id="brand-heading">ST 위에 피어난 불꽃</h2>
          <p className={styles.meaning}>새로운 코스에 도전하는 골퍼의 열정을 불꽃에 담았습니다. 힘차게 뻗어 나가는 불꽃과 그 아래 단단히 자리한 ST가 일곱 브랜드를 하나로 잇습니다.</p>
        </div>
        <div className={styles.stationery}>
          <div><Image src="/brand/st.svg" width={145} height={108} alt="ST그룹의 불꽃 심벌" /></div>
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
        <h3>브랜드 전용 색상</h3>
        <dl className={styles.palette}>
          <div>
            <dt>로열 네이비 <span>#0B3B82</span></dt>
            <dd>여행을 믿고 맡겨주신 분들과의 약속</dd>
          </div>
          <div>
            <dt>플레임 레드 <span>#F32D26</span></dt>
            <dd>낯선 코스에서 첫 티샷을 앞둔 설렘</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>;
}
