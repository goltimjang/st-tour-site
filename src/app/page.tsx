import type { Metadata } from "next";
import Link from "next/link";
import styles from "./home.module.css";
import { site } from "@/data/site";
import { faqs } from "@/data/faq";
import { catalogCountries } from "@/data/catalog";
import { publishedProducts } from "@/data/products";
import CountryProductCarousel from "@/components/CountryProductCarousel";
import FestivalProductCard from "@/components/FestivalProductCard";
import HomeBookingBanners from "@/components/HomeBookingBanners";
import ProductCard from "@/components/ProductCard";
import EventGallery from "@/components/EventGallery";
import CountryCarousel from "@/components/CountryCarousel";
import HomePromotionPopup from "@/components/HomePromotionPopup";
import HeroQuoteWidget from "@/components/HeroQuoteWidget";
import { webPageLd } from "@/data/jsonld";
import { sagaSakura } from "@/data/saga-sakura";

export const metadata: Metadata = {
  title: "해외 골프여행 상품·맞춤 견적 | 에스티골프투어",
  description: "일본 사가현 벚꽃 골프투어부터 베트남 하노이·다낭, 태국, 중국, 괌까지 해외 골프여행을 비교하세요. 골프텔·다색골프·파크골프와 무료 맞춤 견적 상담.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "에스티골프투어 | 국내·해외 골프투어를 한곳에서",
    description: "국내 500개, 해외 1,000개 골프장 골프투어를 한곳에서. 원하는 일정으로 나만의 맞춤 골프여행을 준비하세요.",
    url: "/", siteName: "에스티골프투어", locale: "ko_KR", type: "website",
    images: [{ url: "/og-share-st.jpg", width: 1200, height: 630, alt: "에스티골프투어 · 국내 500개, 해외 1,000개 골프장 골프투어를 한곳에서" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "에스티골프투어 | 국내·해외 골프투어를 한곳에서",
    description: "국내 500개, 해외 1,000개 골프장 골프투어를 한곳에서. 원하는 일정으로 나만의 맞춤 골프여행을 준비하세요.",
    images: ["/og-share-st.jpg"],
  },
};
const homeFaqs = faqs.filter((f) => /미정|어떻게 받|비용이 드|2명이|취소/.test(f.q));
const countryRows = [
  { name: "일본", slug: "japan", description: "사가현 벚꽃 3색 골프부터 미야자키·가고시마까지", products: [sagaSakura.slug, "hana-67b49d0d8a63", "hana-f2c173f5369f"] },
  { name: "베트남", slug: "vietnam", description: "하노이부터 다낭, 나트랑까지", products: ["hana-b1557629f0e5", "hana-912f5b4e8824"], festival: true },
  { name: "태국", slug: "thailand", description: "방콕·파타야·치앙마이에서 즐기는 라운드", products: ["hana-cd8cbf27d594", "hana-bf3c78d5f18c", "hana-7a170301d0df"] },
  { name: "중국", slug: "china", description: "칭다오·샤먼·하이난의 다양한 코스", products: ["hana-3de70b2e8f8e", "hana-d9ec5178e945", "hana-113dba734e28"] },
  { name: "필리핀", slug: "philippines", description: "클락 골프텔부터 여러 코스를 도는 여행까지", products: ["hana-89ed0db8b937", "hana-2ca11e342bc8", "hana-1cde89363822"] },
].map(row => ({ ...row, items: row.products.map(slug => publishedProducts.find(p => p.slug === slug && p.country === row.name && !p.photoPending)).filter(p => p !== undefined) }));

const homeCountryOrder = new Set([...countryRows.map(row => row.slug), ...catalogCountries.map(country => country.slug)]);
const homeCountries = [...homeCountryOrder].flatMap(slug => {
  const country = catalogCountries.find(item => item.slug === slug);
  return country ? [{ slug, name: country.name, image: country.image, count: country.products.length }] : [];
});

export default function Home() {
  return <>
    <link rel="preload" as="image" href="/brand/japan-mobile.webp" media="(max-width: 699px)" />
    <link rel="preload" as="image" href="/brand/japan-wide.webp" media="(min-width: 700px)" />
    <HomePromotionPopup />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd("에스티골프투어 | 국내·해외 골프투어 견적 전문", "/", site.positioning)) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: homeFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }} />
    <div className={styles.home}>
      <section aria-labelledby="home-title">
        <div className={styles.hero}>
          <picture>
            <source media="(max-width: 699px)" srcSet="/brand/japan-mobile.webp" />
            <img src="/brand/japan-wide.webp" width="2042" height="770" fetchPriority="high"
              alt="후지산과 벚꽃을 배경으로 한 일본 골프여행 소개용 연출 이미지" />
          </picture>
          <div className={styles.wrap}>
            <h1 id="home-title">다음 골프여행은<br />어디로 떠나세요?</h1>
            <p>국내 500곳, 해외 1,000곳의 골프장을 한곳에서.</p>
          </div>
        </div>
        <div className={styles.wrap}><HeroQuoteWidget /></div>
      </section>

      <section className={styles.wrap + " " + styles.places}>
        <div className={styles.heading}>
          <h2>나라별 골프여행</h2>
          <Link href="/products/">전체 상품 보기 <span aria-hidden="true">↗</span></Link>
        </div>
        <CountryCarousel countries={homeCountries} featuredSlug="japan" />
      </section>

      <div className={styles.tours}>
        <div className={styles.wrap}>
          {countryRows.map(row => <section key={row.slug} className={styles.shelf} aria-labelledby={`tour-${row.slug}`}>
            <div className={styles.heading}>
              <h2 id={`tour-${row.slug}`}>{row.name} 골프투어</h2>
              <Link href={`/products/country/${row.slug}/`}>{row.name} 전체 보기 <span aria-hidden="true">↗</span></Link>
              <p>{row.description}</p>
            </div>
            <CountryProductCarousel label={`${row.name} 골프투어`}>
              {row.festival && <FestivalProductCard />}
              {row.items.map(p => <ProductCard key={p.slug} product={p} />)}
            </CountryProductCarousel>
            {row.festival && <p className="text-sm text-mute mt-3">로얄CC 페스티벌은 종료된 행사입니다. 일반 상품은 항공 제외 기준이며 최종 조건은 각 상품의 견적에서 확인해 주세요.</p>}
          </section>)}
        </div>
      </div>

      <div className={styles.booking}>
        <div className={styles.wrap + " " + styles.heading}>
          <h2>국내 할인부킹</h2>
          <Link href="/booking/">골프장 보기 <span aria-hidden="true">↗</span></Link>
        </div>
        <HomeBookingBanners />
        <nav className={styles.wrap + " " + styles.themes} aria-label="다른 조건으로 골프여행 찾기">
          <Link href="/products/?theme=파크골프"><strong>파크골프 여행</strong>태국·일본·베트남 상품 보기</Link>
          <Link href="/products/"><strong>출발지별 골프여행</strong>부산·대구·청주 등 출발지 비교</Link>
        </nav>
      </div>

      <section className={styles.guide}>
        <div className={styles.wrap}>
          <h2>견적부터 예약까지</h2>
          <ol>{[
            ["여행 조건 선택", "지역과 인원, 희망 일정을 알려주세요. 일정이 정해지지 않아도 상담할 수 있습니다."],
            ["맞춤 견적 확인", "항공과 숙박, 라운드 비용을 확인하고 원하시는 대로 일정을 조정합니다."],
            ["예약 진행", "티타임과 항공편, 숙소의 예약 가능 여부를 확인하고 총금액과 취소 조건을 안내합니다."],
          ].map(([title, desc]) => <li key={title}><h3>{title}</h3><p>{desc}</p></li>)}</ol>
          <a href="#quick-quote" className="btn bg-white text-royal">맞춤 견적 시작하기</a>
        </div>
      </section>

      <section id="event-photos" className={styles.events}>
        <div className={styles.wrap + " " + styles.heading}>
          <h2>함께한 라운드</h2>
          <Link href="/about/">회사소개 <span aria-hidden="true">↗</span></Link>
          <p>에스티골프투어가 진행한 골프대회와 클럽 페스티벌 현장입니다.</p>
        </div>
        <EventGallery />
        <div className={styles.wrap}><a href={site.bandUrl} target="_blank" rel="noopener noreferrer" className={styles.band}>밴드에서 소식 보기 ↗</a></div>
      </section>

      <section className={styles.wrap + " " + styles.faq}>
        <div><h2>자주 묻는 질문</h2><Link href="/faq/">전체 질문 보기 ↗</Link></div>
        <div>{homeFaqs.map(f => <details key={f.q}>
          <summary>{f.q}</summary><p>{f.a}</p>
        </details>)}</div>
      </section>
    </div>
  </>;
}
