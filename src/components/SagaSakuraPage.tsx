import Image from "next/image";
import Link from "next/link";
import ProductActions from "./ProductActions";
import { sagaSakura as s } from "@/data/saga-sakura";
import { site } from "@/data/site";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import styles from "./SagaSakuraPage.module.css";

export default function SagaSakuraPage() {
  const schemas = [
    webPageLd(s.searchTitle, s.path, s.summary),
    breadcrumbLd([{ name: "해외 골프상품", path: "/products/" }, { name: "일본 골프여행", path: "/products/country/japan/" }, { name: s.title, path: s.path }]),
    { "@context": "https://schema.org", "@type": "TouristTrip", name: s.title, description: s.summary,
      url: `${site.domain}${s.path}`, image: `${site.domain}${s.courses[1].image}`, touristType: "골프여행",
      provider: { "@id": `${site.domain}/#organization` },
      itinerary: { "@type": "ItemList", itemListElement: s.courses.map((c, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name: c.name } })) },
      offers: { "@type": "Offer", name: s.priceLabel, price: s.priceValue, priceCurrency: "KRW", url: `${site.domain}${s.path}`, description: `2027년 3월 28~31일 · 1인 기준 · 왕복 항공 포함. ${s.priceDisclaimer}` } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  return <article className={styles.page}>
    {schemas.map((ld, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />)}
    <div className={styles.heroBand}>
      <Image src={`${s.path}sakura-poster-hero.webp`} alt="" fill preload sizes="100vw" className={styles.heroImage} />
      <div className={styles.wrap}>
        <nav aria-label="현재 위치" className={styles.breadcrumb}><Link href="/products/">해외 골프상품</Link><span>/</span><Link href="/products/country/japan/">일본</Link><span>/</span><span>사가현 벚꽃 골프투어</span></nav>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <h1>일본 사가현 벚꽃<br />3색 골프투어</h1>
            <p className={styles.lead}>텐잔CC·사가클래식CC·와카키CC 54홀, 다케오 벚꽃길과 온천을 함께 즐기는 봄 골프여행.</p>
            <p className={styles.date}>{s.date}<span>{s.duration} · 청주·인천 출발</span></p>
            <div className={styles.price}>
              <span className={styles.promoLabel}>{s.priceLabel}</span>
              <div><strong>{s.price}</strong><small>1인 · 왕복 항공 포함</small></div>
            </div>
            <p className={styles.small}>{s.priceDisclaimer}</p>
            <div className={styles.heroActions}>
              <a href={site.phoneHref} className={styles.primary}>전화 예약 문의</a>
              <a href="#itinerary" className={styles.secondary}>여행 일정 보기</a>
            </div>
          </div>
          <figure className={styles.heroPoster}>
            <a href={s.poster.src} target="_blank" rel="noopener noreferrer" aria-label="사가현 벚꽃 3색 골프투어 포스터 크게 보기 (새 창)">
              <Image
                {...s.poster}
                alt={`${s.title} 홍보 포스터`}
                sizes="(max-width: 359px) calc(100vw - 48px), (max-width: 559px) calc(100vw - 56px), (max-width: 767px) 504px, 288px"
              />
              <span>포스터 크게 보기 <span aria-hidden="true">↗</span></span>
            </a>
            <figcaption>배경과 포스터 속 성·온천은 연출 이미지입니다.</figcaption>
          </figure>
        </section>
      </div>
    </div>
    <div className={`${styles.wrap} ${styles.summary}`}>
      <dl className={styles.facts}>
        <div><dt>출발 공항</dt><dd>청주·인천</dd></div>
        <div><dt>라운드</dt><dd>3개 코스 · 총 54홀</dd></div>
        <div><dt>숙박</dt><dd>{s.hotel} 3박</dd></div>
        <div><dt>현지 일정</dt><dd>벚꽃 산책 · 다케오 온천</dd></div>
      </dl>
    </div>

    <nav className={`product-section-nav ${styles.sectionNav}`} aria-label="상품 내용 바로가기"><div className={`${styles.wrap} flex overflow-x-auto`}>
      {[["courses", "3색 골프장"], ["itinerary", "여행 일정"], ["stay", "숙박·항공"], ["costs", "포함·별도 비용"], ["conditions", "예약 안내"], ["quote", "전화 문의"], ["faq", "자주 묻는 질문"]].map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
    </div></nav>

    <section id="courses" className={`${styles.section} ${styles.courseBand}`}>
      <div className={styles.wrap}>
        <div className={styles.sectionHead}><h2>사가현에서 만나는 3색 골프</h2><span>텐잔CC, 사가클래식CC, 와카키CC에서 하루 18홀씩 라운드합니다.</span></div>
        <div className={styles.courseGrid}>
          {s.courses.map(c => <figure key={c.name} className={styles.course}>
            <div className={styles.courseImage}><Image src={c.image} alt={c.caption} fill sizes="(max-width: 767px) calc(100vw - 40px), 370px" className="object-cover" /></div>
            <figcaption>
              <p className={styles.courseDay}>{c.day} · 18홀</p>
              <h3>{c.name}</h3>
              <p className={styles.courseDescription}>{c.description}</p>
              <div className={styles.courseLinks}>
                <a href={c.url} target="_blank" rel="noopener noreferrer">공식 코스 안내</a>
                {c.original && <a href={c.original} target="_blank" rel="noopener noreferrer">보정 전 사진</a>}
              </div>
              {c.original && <p className={styles.retouch}>AI 보정 이미지</p>}
            </figcaption>
          </figure>)}
        </div>
        <p className={styles.small}>골프장 사진은 각 코스의 공식 사진·영상에서 가져왔습니다.</p>
        <details className={styles.facilities}>
          <summary>클럽하우스 사진도 보기</summary>
          <div className={styles.facilityGrid}>
            {[["saga-classic-clubhouse", "사가클래식CC · 클럽하우스와 돌다리"], ["wakaki-clubhouse", "와카키CC · 클럽하우스 전경"]].map(([file, caption]) => <figure key={file}>
              <div className={styles.courseImage}><Image src={`${s.path}${file}.webp`} alt={caption} fill sizes="(max-width: 767px) calc(100vw - 40px), 550px" className="object-cover" /></div>
              <figcaption className={styles.small}>{caption}</figcaption>
            </figure>)}
          </div>
        </details>
      </div>
    </section>

    <section className={styles.spring}>
      <div className={`${styles.wrap} ${styles.springGrid}`}>
        <figure><div className={styles.sakuraImage}><Image src="/products/saga-sakura-2027/sakura.webp" alt="일본의 벚꽃 참고 사진, 사가현 방문지나 투어 골프장 촬영 사진 아님" fill sizes="(max-width: 767px) 100vw, 480px" className="object-cover" /></div><figcaption>봄 분위기 참고 사진 · W2z / Wikimedia Commons / CC0</figcaption></figure>
        <div>
          <h2>다케오의 벚꽃길과 온천</h2>
          <dl className={styles.springDates}>
            <div><dt>3월 29일</dt><dd>다케오신사와 시립도서관 주변을 산책하고, 저녁에는 후나모리 사시미 특식을 즐깁니다.</dd></div>
            <div><dt>3월 30일</dt><dd>사가클래식CC에서 라운드한 뒤 다케오 온천에서 쉬어갑니다.</dd></div>
          </dl>
          <p className={styles.small}>벚꽃 개화 시기와 상태는 기온·날씨에 따라 달라집니다.</p>
        </div>
      </div>
    </section>

    <section id="itinerary" className={`${styles.wrap} ${styles.section}`}>
      <div className={styles.sectionHead}><h2>3박 4일 여행 일정</h2><span>{s.date}</span></div>
      <ol className={styles.itinerary}>
        {s.itinerary.map((d, i) => <li key={d.date}>
          <details open={i === 0}>
            <summary>
              <span className={styles.day}><strong>{i + 1}일차</strong><span>{d.date} {d.weekday}</span></span>
              <span className={styles.dayTitle}>{d.title}</span>
            </summary>
            <div className={styles.dayPlan}>
              <ul>{d.plan.map(p => <li key={p}>{p}</li>)}</ul>
              <p className={styles.meals}>{d.meal}</p>
            </div>
          </details>
        </li>)}
      </ol>
      <p className={styles.small}>항공편이나 날씨, 현지 운영 상황에 따라 일정과 골프장이 바뀔 수 있습니다. 예약 전에 최종 일정을 안내해 드립니다.</p>
    </section>

    <section id="stay" className={styles.practical}>
      <div className={`${styles.wrap} ${styles.section}`}>
        <div className={styles.sectionHead}><h2>숙박과 출발 안내</h2></div>
        <div className={styles.infoGrid}>
          <div><h3>{s.hotel}</h3><p>여행 기간 동안 이 호텔에서 3박합니다.</p><dl className={styles.infoList}><div><dt>객실</dt><dd>1·2·4인실 선착순 배정</dd></div><div><dt>식사</dt><dd>조식 3회 · 석식 3회 포함</dd></div><div><dt>특식</dt><dd>3월 29일 후나모리 사시미</dd></div></dl><p className={styles.small}>희망 객실의 예약 가능 여부와 추가 요금은 전화로 확인해 주세요.</p></div>
          <div><h3>청주 / 인천 ↔ 후쿠오카</h3><p>전화하실 때 희망 출발 공항을 말씀해 주세요.</p><dl className={styles.infoList}><div><dt>청주 출국</dt><dd>3/28 17:05 → 후쿠오카 18:20</dd></div><div><dt>청주 귀국</dt><dd>3/31 후쿠오카 19:20 → 청주 20:40</dd></div><div><dt>인천편</dt><dd>항공사·시간은 상담 시 개별 확인</dd></div></dl><p className={styles.small}>청주편은 현지 시각 기준 예정입니다. 실제 항공편과 좌석은 예약 전 확인해 드립니다.</p></div>
        </div>
      </div>
    </section>

    <section id="costs" className={`${styles.wrap} ${styles.section}`}>
      <div className={styles.sectionHead}>
        <h2>상품 가격과 포함사항</h2>
      </div>
      <div className={styles.costSummary}>
        <p><span>{s.priceLabel} · 왕복 항공 포함 1인</span><strong>{s.price}</strong></p>
        <p>{s.priceDisclaimer}</p>
      </div>
      <div className={styles.costGrid}><div><h3>포함사항</h3><ul>{s.includes.map(x => <li key={x}>{x}</li>)}</ul></div><div><h3>불포함 · 별도 비용</h3><ul>{s.excludes.map(x => <li key={x}>{x}</li>)}</ul><p className={styles.small}>캐디 이용 가능 여부와 비용은 전화로 문의해 주세요.</p></div></div>
    </section>

    <section id="conditions" className={`${styles.wrap} ${styles.section} ${styles.conditions}`}>
      <div>
        <h2>문의부터 예약까지</h2>
        <ol>
          <li><h3>전화로 여행 조건 알려주기</h3><p>인원과 희망 출발 공항, 객실 유형을 말씀해 주세요.</p></li>
          <li><h3>좌석과 최종 금액 확인</h3><p>항공편·객실·티타임을 확인하고, 추가 비용과 변경·취소 조건을 안내해 드립니다.</p></li>
          <li><h3>조건 확인 후 예약금 납부</h3><p>예약금은 1인 700,000원이며 일부 항공료가 포함됩니다. 잔금은 확정 금액을 기준으로 출발 20~30일 전 안내해 드립니다.</p></li>
        </ol>
        <p className={styles.small}>온천 이용 시 개인 수건을 준비해 주세요. 취소·환불은 입금 전 안내받는 여행계약서와 항공·숙소·골프장의 조건을 확인해 주세요.</p>
        <ProductActions slug={s.slug} title={s.title} />
      </div>
    </section>

    <section id="quote" className={`${styles.quote} product-section`}>
      <div className={`${styles.wrap} ${styles.section} ${styles.callPanel}`}>
        <div>
          <h2>사가현 골프투어 전화 예약 문의</h2>
          <p>희망 출발 공항과 여행 인원, 객실을 알려주시면 예약 가능 여부와 최종 금액을 확인해 드립니다.</p>
        </div>
        <div className={styles.callDetails}>
          <a href={site.phoneHref} className={styles.primary}>전화 예약 문의 · {site.phone}</a>
          <p className={styles.small}>상담 시간 {site.company.phoneHours}</p>
        </div>
      </div>
    </section>

    <section id="faq" className={`${styles.wrap} ${styles.section}`}>
      <div className={styles.sectionHead}><h2>자주 묻는 질문</h2></div>
      <div className={styles.faq}>
        {s.faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div>
      <p className={styles.small}>상품 안내 확인일 {site.contentUpdated} · {site.name}</p>
      <Link href="/products/country/japan/" className={styles.backLink}>다른 일본 골프여행 보기</Link>
    </section>
  </article>;
}
