import type { Metadata } from "next";
import Link from "next/link";
import styles from "./home.module.css";
import { site } from "@/data/site";
import { faqs } from "@/data/faq";
import { catalogCountries } from "@/data/catalog";
import { publishedProducts } from "@/data/products";
import CountryProductCarousel from "@/components/CountryProductCarousel";
import TourEvents from "@/components/TourEvents";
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
  description: "일본 사가현 벚꽃 골프투어와 베트남·태국·중국·괌 골프여행을 소개합니다. 여행지별 코스와 숙소를 비교하고 원하는 일정으로 무료 견적을 받아보세요.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "에스티골프투어 | 국내·해외 골프투어를 한곳에서",
    description: "국내 500곳과 해외 1,000곳의 골프장을 둘러보세요. 출발일과 인원에 맞춰 라운드와 숙박 일정을 제안합니다.",
    url: "/", siteName: "에스티골프투어", locale: "ko_KR", type: "website",
    images: [{ url: "/og-share-st.jpg", width: 1200, height: 630, alt: "에스티골프투어 · 국내 500개, 해외 1,000개 골프장 골프투어를 한곳에서" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "에스티골프투어 | 국내·해외 골프투어를 한곳에서",
    description: "국내 500곳과 해외 1,000곳의 골프장을 둘러보세요. 출발일과 인원에 맞춰 라운드와 숙박 일정을 제안합니다.",
    images: ["/og-share-st.jpg"],
  },
};
const homeFaqs = faqs.filter((f) => /미정|어떻게 받|비용이 드|2명이|취소/.test(f.q));
const countryRows = [
  { name: "일본", slug: "japan", description: "사가현의 벚꽃길과 미야자키·가고시마의 골프 리조트", products: [sagaSakura.slug, "hana-67b49d0d8a63", "hana-f2c173f5369f"] },
  { name: "베트남", slug: "vietnam", description: "하노이·다낭·나트랑에서 즐기는 5일 골프여행", products: ["hana-0f8104f0807b", "hana-b1557629f0e5", "hana-912f5b4e8824"] },
  { name: "태국", slug: "thailand", description: "방콕·파타야의 호텔과 치앙마이의 골프텔", products: ["hana-cd8cbf27d594", "hana-bf3c78d5f18c", "hana-7a170301d0df"] },
  { name: "중국", slug: "china", description: "칭다오 3일, 샤먼 4일, 하이난 5일", products: ["hana-3de70b2e8f8e", "hana-d9ec5178e945", "hana-113dba734e28"] },
  { name: "필리핀", slug: "philippines", description: "클락 골프텔과 시내 호텔, 숙소에 따라 달라지는 5일 일정", products: ["hana-89ed0db8b937", "hana-2ca11e342bc8", "hana-1cde89363822"] },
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
            <h1 id="home-title">이번 골프여행은<br />어디로 떠날까요?</h1>
            <p>국내 500곳, 해외 1,000곳의 골프장을 둘러보세요.</p>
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
              {row.items.map(p => <ProductCard key={p.slug} product={p} />)}
            </CountryProductCarousel>
            {row.slug === "vietnam" && <p className="text-sm text-mute mt-3">베트남 상품은 항공권이 별도이며, 최종 요금과 포함 내역은 견적서에서 확인하실 수 있습니다.</p>}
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
          <Link href="/products/"><strong>출발지별 골프여행</strong>부산·대구·청주 등 출발지별 상품 보기</Link>
        </nav>
      </div>

      <section className={styles.guide}>
        <div className={styles.wrap}>
          <h2>견적부터 예약까지</h2>
          <ol>{[
            ["여행 상담", "언제, 몇 분이 함께 가시나요? 날짜나 여행지가 아직 고민이라면 상담하면서 정하셔도 됩니다."],
            ["견적과 일정 확인", "견적서에서 항공권 포함 여부와 숙박비, 라운드 비용을 확인하세요. 바꾸고 싶은 일정은 함께 조율합니다."],
            ["예약 진행", "티타임과 숙소, 항공편을 예약할 수 있는지 확인합니다. 총액과 취소 조건을 안내한 뒤 예약을 진행합니다."],
          ].map(([title, desc]) => <li key={title}><h3>{title}</h3><p>{desc}</p></li>)}</ol>
          <a href="#quick-quote" className="btn bg-white text-royal">맞춤 견적 요청하기</a>
        </div>
      </section>

      <section id="events" className={styles.events} aria-labelledby="events-title">
        <div className={styles.wrap}>
          <div className={styles.heading}>
            <h2 id="events-title">에스티행사</h2>
            <Link href="/events/">행사 전체 보기 <span aria-hidden="true">↗</span></Link>
          </div>
          <TourEvents onHome />
        </div>
        <div id="event-photos" className={styles.wrap + " " + styles.heading + " pt-[var(--space)]"}>
          <h2>대회 현장</h2>
          <Link href="/about/">회사소개 <span aria-hidden="true">↗</span></Link>
          <p>에스티골프투어가 진행한 골프대회와 클럽 페스티벌의 현장 사진입니다.</p>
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
