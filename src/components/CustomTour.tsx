import Link from "next/link";
import { tier1, tier2, tier3 } from "@/data/destinations";
import { domesticPrices, overseasPrices, priceDisclaimer } from "@/data/prices";
import { site } from "@/data/site";
import QuoteForm from "./QuoteForm";
import CourseExplorer from "./CourseExplorer";
import OverseasExplorer from "./OverseasExplorer";
import TourHero from "./TourHero";
import styles from "./Tour.module.css";

type Props = { type: "domestic" | "overseas"; faqs: {q: string; a: string}[] };

export default function CustomTour({ type, faqs }: Props) {
  const domestic = type === "domestic";
  const region = domestic ? "국내" : "해외";
  const prices = domestic ? domesticPrices : overseasPrices;
  return <div className={styles.page}>
    <TourHero title={`${region} 맞춤 골프여행`}
      image={domestic ? "/images/domestic.jpg" : "/images/destinations/vietnam.webp"}
      alt={domestic ? "산자락을 따라 펼쳐진 국내 골프여행 소개 이미지" : "베트남 골프여행을 소개하는 AI 연출 이미지"}>
      {domestic ? <>전국 {site.stats.courses}개 골프장 중 원하는 코스를 골라보세요.<br />당일 라운드부터 숙박까지 맞춰 드립니다.</>
        : <>여행지와 출발일을 알려주세요.<br />항공과 숙소, 라운드를 일정에 맞춰 준비합니다.</>}
    </TourHero>
    <div className={styles.wrap}>
      <nav className={styles.switcher} aria-label="맞춤 골프여행 선택">
        <Link href="/overseas/" aria-current={!domestic ? "page" : undefined}>해외 견적</Link>
        <Link href="/domestic/" aria-current={domestic ? "page" : undefined}>국내 견적</Link>
        <a href="#courses">골프장 지도 <span aria-hidden="true">↓</span></a>
      </nav>
      <div className={styles.columns}>
        <section id="quote" aria-label={`${region} 맞춤 견적`} className="min-w-0">
          <QuoteForm key={type} type={type} />
        </section>
        <aside className={styles.advice}>
          <section className={styles.tip}>
            <h2>골프장을 찾고 계신가요?</h2>
            <p>지도에서 코스를 담고 ‘이 골프장으로 견적 요청’을 누르면 선호 골프장에 반영됩니다. 아직 정하지 않으셨다면 지역과 일정에 맞춰 추천해 드립니다.</p>
            <a href="#courses">{region} 골프장 지도 보기 ↓</a>
          </section>
          {!domestic && <section>
            <h2>나라별 추천 시즌</h2>
            <div className={styles.seasonLinks}>
              {tier1.map(d => <Link key={d.slug} href={`/overseas/${d.slug}/`}><strong>{d.name}골프투어</strong><span>{d.season} ↗</span></Link>)}
            </div>
            <p className="text-sm mt-4 text-mute">{[...tier2, ...tier3].map(d => d.name).join(" · ")} 여행도 상담할 수 있습니다.</p>
          </section>}
          <section>
            <h2>{region} 골프투어 가격 안내</h2>
            <p className="text-mute">{priceDisclaimer}</p>
            <details className={styles.example}>
              <summary>견적을 받을 수 있는 일정 예시</summary>
              <ul>{prices.map(row => <li key={row.dest}>{row.dest} · {row.from}</li>)}</ul>
              <p>{prices[0].range}</p>
            </details>
          </section>
          <section>
            <h2>자주 묻는 질문</h2>
            <div className={styles.questions}>{faqs.map(f => <details key={f.q}>
              <summary>{f.q}</summary><p>{f.a}</p>
            </details>)}</div>
          </section>
          <p className="text-xs text-mute">에스티골프투어 · {site.contentUpdated} 기준</p>
        </aside>
      </div>
      <section id="courses" className={styles.courses}>
        {domestic ? <CourseExplorer /> : <OverseasExplorer />}
        <a className="btn btn-royal mt-6" href="#quote">견적서로 돌아가기 ↑</a>
      </section>
    </div>
  </div>;
}
