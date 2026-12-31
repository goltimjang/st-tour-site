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
    "일본·베트남·태국·중국·괌 등 해외 골프여행과 파크골프 상품을 출발지별로 살펴보세요. 골프장과 숙소, 라운드 일정을 비교하고 무료 견적을 요청할 수 있습니다.",
  alternates: { canonical: "/products/" },
};

const crumbLd = breadcrumbLd([{ name: "골프투어 상품", path: "/products/" }]);
const pageLd = webPageLd(
  "해외 골프여행 상품 | 국가·지역·출발지별 비교",
  "/products/",
  metadata.description as string
);

const listLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "에스티골프투어 해외 골프상품",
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

      <div className={styles.landing}>
        <TourHero title="해외 골프상품" image="/images/destinations/guam-saipan.webp" alt="괌·사이판 해안 골프여행을 소개하는 AI 연출 이미지">
          골프텔과 다색골프, 파크골프 여행을 소개합니다.<br />출발지별로 코스와 숙소를 비교해 보세요.
        </TourHero>
        <section className={styles.wrap + " " + styles.catalog}>
          <ProductGrid products={publishedProducts} />
          <nav aria-label="국가별 상품 페이지" className={styles.directory}>
            <h2>나라별 골프상품</h2>
            {catalogCountries.map(c => <Link key={c.slug} href={`/products/country/${c.slug}/`}>{c.name}</Link>)}
          </nav>
          <div className={styles.help}>
            <div><h2>일정을 따로 맞추고 싶으신가요?</h2>
              <p>출발일과 인원에 맞춰 예약 가능한 골프장과 숙소를 찾아드립니다.</p></div>
            <div className="flex flex-wrap gap-3">
              <Link href="/overseas/#quote" className="btn btn-royal">해외 맞춤 견적</Link>
              <Link href="/domestic/#quote" className="btn btn-light">국내 맞춤 견적</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
