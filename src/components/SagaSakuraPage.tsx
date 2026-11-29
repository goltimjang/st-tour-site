import Image from "next/image";
import Link from "next/link";
import QuoteForm from "./QuoteForm";
import ProductActions from "./ProductActions";
import { sagaSakura as s, sagaQuote } from "@/data/saga-sakura";
import { site } from "@/data/site";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import styles from "./SagaSakuraPage.module.css";

export default function SagaSakuraPage() {
  const schemas = [
    webPageLd(s.title, s.path, s.summary),
    breadcrumbLd([{ name: "해외 골프상품", path: "/products/" }, { name: "일본 골프여행", path: "/products/country/japan/" }, { name: s.title, path: s.path }]),
    { "@context": "https://schema.org", "@type": "TouristTrip", name: s.title, description: s.summary,
      url: `${site.domain}${s.path}`, image: `${site.domain}${s.courses[1].image}`, touristType: "골프여행",
      provider: { "@id": `${site.domain}/#organization` },
      itinerary: { "@type": "ItemList", itemListElement: s.courses.map((c, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name: c.name } })) },
      offers: { "@type": "Offer", price: s.priceValue, priceCurrency: "KRW", url: `${site.domain}${s.path}`, description: "2027년 3월 28~31일 · 1인 기준 · 왕복 항공 포함 · 항공·객실 가능 여부와 최종 조건은 상담 후 확인" } },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  return <article className={styles.page}>
    {schemas.map((ld, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />)}
    <div className={styles.wrap}>
      <nav aria-label="현재 위치" className={styles.breadcrumb}><Link href="/products/">해외 골프상품</Link><span>/</span><Link href="/products/country/japan/">일본</Link><span>/</span><span>사가현 벚꽃 골프투어</span></nav>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.destination}>2027 봄, 일본 사가현</p>
          <h1>사가현 벚꽃<br />3색 골프투어</h1>
          <p className={styles.lead}>매일 다른 코스, 라운드 뒤에는<br />벚꽃 산책과 따뜻한 온천.</p>
          <p className={styles.date}>{s.date}<br /><span>3박 4일 · 청주 / 인천 출발</span></p>
          <div className={styles.price}><small>왕복 항공 포함 · 1인</small><strong>{s.price}</strong></div>
          <p className={styles.small}>중식·귀국일 석식·여행자보험·개인 경비 별도.<br />항공·객실별 최종 조건은 견적서로 안내합니다.</p>
          <a href="#quote" className={styles.primary}>이 여행 무료 견적받기</a>
        </div>
        <figure className={styles.heroPhoto}>
          <Image src={s.courses[1].image} alt={s.courses[1].caption} fill priority sizes="(max-width: 767px) 100vw, 60vw" className="object-cover" />
          <figcaption>사가클래식CC, 수변을 따라 펼쳐지는 18번 홀</figcaption>
        </figure>
      </section>
      <dl className={styles.facts}>{[["라운드", "3개 코스 · 총 54홀"], ["숙박", "타쿠 시티 호텔 마쓰야 3박"], ["함께 즐겨요", "벚꽃 산책 · 다케오 온천"]].map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
    </div>

    <nav className="product-section-nav" aria-label="상품 내용 바로가기"><div className={`${styles.wrap} flex overflow-x-auto`}>
      {[["courses", "3색 골프장"], ["itinerary", "여행 일정"], ["stay", "숙박·항공"], ["costs", "포함·별도 비용"], ["conditions", "예약 안내"], ["quote", "무료 견적"]].map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
    </div></nav>

    <section id="courses" className={`${styles.wrap} ${styles.section}`}>
      <div className={styles.sectionHead}><p>세 번의 라운드, 세 가지 풍경</p><h2>사가현에서 만나는 3색 골프</h2><span>하루 18홀씩, 서로 다른 세 코스를 경험하는 일본골프투어입니다.</span></div>
      <div className={styles.courseGrid}>{s.courses.map(c => <figure key={c.name} className={styles.course}>
        <div className={styles.courseImage}><Image src={c.image} alt={c.caption} fill sizes="(max-width: 767px) 100vw, 370px" className="object-cover" /></div>
        <figcaption><p>{c.day} · 18홀</p><h3>{c.name}</h3><span>{c.description}</span><a href={c.url} target="_blank" rel="noopener noreferrer">공식 코스 안내 보기</a></figcaption>
      </figure>)}</div>
      <p className={styles.small}>각 골프장 공식 사진·영상에서 확인한 실제 코스 사진입니다. 여행 당일의 날씨·잔디·개화 모습과는 다를 수 있습니다.</p>
      <details className={styles.facilities}><summary>클럽하우스 사진도 보기</summary><div className={styles.facilityGrid}>{[["saga-classic-clubhouse", "사가클래식CC · 클럽하우스와 돌다리"], ["wakaki-clubhouse", "와카키CC · 클럽하우스 전경"]].map(([file, caption]) => <figure key={file}><div className={styles.courseImage}><Image src={`/products/saga-sakura-2027/${file}.webp`} alt={caption} fill sizes="(max-width: 767px) 100vw, 550px" className="object-cover" /></div><figcaption className={styles.small}>{caption}</figcaption></figure>)}</div></details>
    </section>

    <section className={styles.spring}>
      <div className={`${styles.wrap} ${styles.springGrid}`}>
        <figure><div className={styles.sakuraImage}><Image src="/products/saga-sakura-2027/sakura.webp" alt="일본의 벚꽃 참고 사진, 사가현 방문지나 투어 골프장 촬영 사진 아님" fill sizes="(max-width: 767px) 100vw, 480px" className="object-cover" /></div><figcaption>봄 분위기 참고 사진 · W2z / Wikimedia Commons / CC0</figcaption></figure>
        <div><p className={styles.destination}>라운드만으로는 아쉬운 봄이니까</p><h2>벚꽃을 걷고, <br />온천에서 쉬어가요.</h2><p>다케오신사와 녹나무, 시립도서관을 둘러보는 산책. 라운드 뒤에는 다케오 온천에서 여유를 더합니다.</p><p>저녁에는 후나모리 사시미 특식도 준비된 일정입니다.</p><p className={styles.small}>벚꽃 개화 시기와 상태는 기온·날씨에 따라 달라집니다. 특정 개화 상태를 보장하지 않습니다.</p></div>
      </div>
    </section>

    <section id="itinerary" className={`${styles.wrap} ${styles.section}`}>
      <div className={styles.sectionHead}><p>2027. 3. 28 ~ 3. 31</p><h2>3박 4일, 이렇게 여행해요</h2><span>방문 순서와 이동 흐름을 한눈에 확인하세요.</span></div>
      <ol className={styles.itinerary}>{s.itinerary.map((d, i) => <li key={d.date}>
        <div className={styles.day}><span>{i + 1}일차</span><strong>{d.date}</strong><span>{d.weekday}</span></div>
        <div className={styles.dayPlan}><h3>{d.title}</h3><ul>{d.plan.map(p => <li key={p}>{p}</li>)}</ul><p className={styles.meals}>{d.meal}</p></div>
      </li>)}</ol>
      <p className={styles.small}>항공·기상·골프장 및 현지 사정에 따라 일정과 골프장은 변경될 수 있습니다. 최종 일정은 예약 전 안내합니다.</p>
    </section>

    <section id="stay" className={styles.practical}>
      <div className={`${styles.wrap} ${styles.section}`}>
        <div className={styles.sectionHead}><p>여행 전에 확인하세요</p><h2>숙박과 출발 안내</h2></div>
        <div className={styles.infoGrid}>
          <div><h3>{s.hotel}</h3><p>에스티투어 단독 이용으로 안내된 숙소에서 3박을 머무릅니다.</p><dl className={styles.infoList}><div><dt>객실</dt><dd>선착순 1·2·4인실 희망 접수</dd></div><div><dt>식사</dt><dd>조식 3회 · 석식 3회 포함</dd></div><div><dt>특식</dt><dd>3월 29일 후나모리 사시미</dd></div></dl><p className={styles.small}>객실 타입별 가능 여부와 추가금은 상담 시 확인합니다.</p></div>
          <div><h3>청주 / 인천 ↔ 후쿠오카</h3><p>출발 공항을 선택해 견적을 요청해주세요.</p><dl className={styles.infoList}><div><dt>청주 출국</dt><dd>3/28 17:05 → 후쿠오카 18:20</dd></div><div><dt>청주 귀국</dt><dd>3/31 후쿠오카 19:20 → 청주 20:40</dd></div><div><dt>인천편</dt><dd>항공사·시간은 상담 시 개별 확인</dd></div></dl><p className={styles.small}>청주편은 제공 일정표의 예정 시간이며 현지 시각 기준입니다. 항공편과 좌석은 예약 전 재확인합니다.</p></div>
        </div>
      </div>
    </section>

    <section id="costs" className={`${styles.wrap} ${styles.section}`}>
      <div className={styles.sectionHead}><p>가격을 볼 때, 함께 확인해요</p><h2>139만원에 포함되는 것</h2><span>1인 기준 · 왕복 항공 포함 상품입니다.</span></div>
      <div className={styles.costGrid}><div><h3>포함사항</h3><ul>{s.includes.map(x => <li key={x}>{x}</li>)}</ul></div><div><h3>불포함 · 별도 비용</h3><ul>{s.excludes.map(x => <li key={x}>{x}</li>)}</ul><p className={styles.small}>캐디 이용 여부·비용 등 안내에 없는 조건은 예약 전 확인해주세요.</p></div></div>
    </section>

    <section id="conditions" className={`${styles.wrap} ${styles.section} ${styles.conditions}`}>
      <div><h2>문의부터 예약까지</h2><ol>{[["여행 조건 보내기", "출발 공항·인원·희망 객실을 남겨주세요."], ["가능 여부와 최종 견적 확인", "항공·객실·티타임, 추가 비용과 취소 조건을 확인합니다."], ["예약 조건 확인 후 입금", "예약금 1인 700,000원(일부 항공료 포함). 잔금 690,000원은 출발 20~30일 전 안내합니다."]].map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol><p className={styles.small}>개별 추가 비용이 발생하면 최종 금액과 잔금은 달라질 수 있습니다. 온천 이용 시 개인 수건을 준비해주세요. 취소·환불은 입금 전 제공되는 여행계약서와 항공·숙소·골프장별 조건을 확인해주세요.</p><ProductActions slug={s.slug} title={s.title} /></div>
      <details className={styles.poster}><summary>홍보 포스터 펼쳐보기</summary><a href={s.poster} target="_blank" rel="noopener noreferrer" className="block mt-3"><Image src={s.poster} alt="일본 사가현 벚꽃 3색 골프투어 제공 홍보 포스터, 2027년 3월 28~31일 항공료 포함 139만원" width={1100} height={1556} className="w-full h-auto" /></a><p className={styles.small}>제공된 홍보 디자인입니다. 상단 벚꽃·성·온천은 분위기 연출 이미지이며 실제 방문 시설 사진이 아닙니다. 골프장은 위 실제 코스 사진에서 확인하세요.</p></details>
    </section>

    <section id="quote" className={`${styles.quote} product-section`}>
      <div className={`${styles.wrap} ${styles.section} ${styles.quoteGrid}`}>
        <div><p className={styles.destination}>마음에 드셨다면, 함께 준비해요</p><h2>이번 봄 여행, <br />견적부터 받아보세요.</h2><p>여행 일정과 골프장은 담아두었습니다.<br />희망 출발지와 인원을 확인하고 연락처를 남겨주세요.</p><a href={site.phoneHref} className={styles.phone}>전화 상담 {site.phone}</a><p className={styles.small}>{site.company.hours}</p></div>
        <QuoteForm type="overseas" product={sagaQuote} />
      </div>
    </section>

    <section className={`${styles.wrap} ${styles.section}`}><div className={styles.sectionHead}><h2>자주 묻는 질문</h2></div><div className={styles.faq}>{s.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div><p className={styles.small}>상품 안내 확인일: {site.contentUpdated} · 상담 및 견적: {site.name}</p><Link href="/products/country/japan/" className={styles.backLink}>다른 일본 골프여행 보기</Link></section>
  </article>;
}
