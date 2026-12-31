import type { Metadata } from "next";
import Link from "next/link";
import TourHero from "@/components/TourHero";
import styles from "@/components/Tour.module.css";
import { notFound } from "next/navigation";
import { catalogCountries } from "@/data/catalog";
import { site } from "@/data/site";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import ProductGrid from "@/components/ProductGrid";
export function generateStaticParams() { return catalogCountries.map(c => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{slug: string}> }): Promise<Metadata> {
  const {slug} = await params; const country = catalogCountries.find(c => c.slug === slug);
  if (!country) return {};
  return {title: `${country.name} 골프여행 상품·가격 비교`, description: country.intro, alternates: {canonical: `/products/country/${slug}/`}, openGraph: {images: [{url: country.image, alt: `${country.name} 지역 소개용 AI 이미지`}]}};
}
export default async function CountryProducts({params}: {params: Promise<{slug:string}>}) {
  const {slug} = await params; const c = catalogCountries.find(c => c.slug === slug); if (!c) notFound();
  const path = `/products/country/${slug}/`;
  const schemas = [webPageLd(`${c.name} 골프여행 상품`, path, c.intro), breadcrumbLd([{name: "해외 골프상품", path:"/products/"}, {name:`${c.name} 골프여행`,path}]), {"@context":"https://schema.org","@type":"ItemList",name:`${c.name} 골프여행 상품`,numberOfItems:c.products.length,itemListElement:c.products.map((p,i)=>({"@type":"ListItem",position:i+1,name:p.title,url:`${site.domain}/products/${p.slug}/`}))}];
  return <>{schemas.map((s,i)=><script key={i} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(s)}}/>)}
    <div className={styles.landing}>
      <TourHero title={`${c.name} 골프여행`} image={c.image} alt={`${c.name} 지역 소개용 AI 이미지, 실제 상품 시설 아님`}
        back={<Link href="/products/">← 전체 해외 골프상품</Link>}>
        {c.intro}
      </TourHero>
      <section className={styles.wrap + " " + styles.catalog}>
        <ProductGrid products={c.products} fixedCountry={c.name}/>
        <div className={styles.help}>
          <div>
            <h2>{c.name} 골프여행 상담</h2>
            <p>여행지와 출발 공항을 알려주세요. 일정별 라운드 횟수와 객실 유형, 카트비와 캐디피, 현지 교통비를 확인해 드립니다.</p>
          </div>
          <a href={site.phoneHref} className="btn btn-royal">전화로 여행 상담</a>
        </div>
      </section>
    </div>
  </>;
}
