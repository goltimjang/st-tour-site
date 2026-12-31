import type { Metadata } from "next";
import Link from "next/link";
import { publishedProducts } from "@/data/products";
import { site } from "@/data/site";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import { catalogCountries } from "@/data/catalog";
import TourHero from "@/components/TourHero";
import styles from "@/components/Tour.module.css";
import ProductGrid from "@/components/ProductGrid";

export const metadata: Metadata = {
  title: "해외 골프여행 상품 | 국가·지역·출발지별 비교",
  description:
    "베트남·태국·일본·중국·괌 등 해외 골프여행과 파크골프 상품. 국가·지역·출발지별 상품과 현지 일정을 비교하고 에스티골프투어에 무료 견적을 요청하세요.",
  alternates: { canonical: "/products/" },
};

const crumbLd = breadcrumbLd([{ name: "골프투어 상품", path: "/products/" }]);
const pageLd = webPageLd(
  "해외 골프여행 상품 | 국가·지역·출발지별 비교",
  "/products/",
  "에스티골프투어가 진행하는 국내·해외 골프투어 패키지 목록."
);

const listLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "에스티골프투어 골프투어 상품",
  numberOfItems: publishedProducts.length,
  itemListElement: publishedProducts.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.title,
    url: `${site.domain}/products/${p.slug}/`,
  })),
};

export default function ProductsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />

      <div className={styles.page}>
        <TourHero title="해외 골프상품" image="/images/destinations/guam-saipan.webp" alt="괌·사이판 해안 골프여행을 소개하는 AI 연출 이미지">
          골프텔부터 다색골프, 파크골프까지.<br />여행지와 출발지에 맞는 일정을 찾아보세요.
        </TourHero>
        <section className={styles.wrap + " " + styles.catalog}>
          <ProductGrid products={publishedProducts} />
          <nav aria-label="국가별 상품 페이지" className={styles.directory}>
            <h2>나라별 골프상품</h2>
            {catalogCountries.map(c => <Link key={c.slug} href={`/products/country/${c.slug}/`}>{c.name}</Link>)}
          </nav>
          <div className={styles.help}>
            <div><h2>원하는 일정이 없으세요?</h2>
              <p>지역과 날짜를 알려주시면 예약 가능한 일정을 확인해 드립니다.</p></div>
            <div className="flex flex-wrap gap-3">
              <Link href="/overseas/#quote" className="btn btn-royal">해외 견적</Link>
              <Link href="/domestic/#quote" className="btn btn-light">국내 견적</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
