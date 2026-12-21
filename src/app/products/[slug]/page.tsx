import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { publishedProducts, findProduct } from "@/data/products";
import { site } from "@/data/site";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import ProductActions from "@/components/ProductActions";
import ProductDetails from "@/components/ProductDetails";
import ProductGallery from "@/components/ProductGallery";
import QuoteForm from "@/components/QuoteForm";
import ProductCard from "@/components/ProductCard";
import SagaSakuraPage from "@/components/SagaSakuraPage";
import { sagaSakura } from "@/data/saga-sakura";
import { countryHref } from "@/data/catalog";

const royalArchiveSlug = "royalcc-festival-2026";
const royalArchiveTitle = "로얄CC 클럽 페스티벌 2026 행사 종료";
const royalArchiveDescription = "2026년 12월 13~17일에 진행된 로얄CC 클럽 페스티벌입니다. 신규 참가 신청은 종료됐습니다.";

export function generateStaticParams() {
  return [{ slug: royalArchiveSlug }, ...publishedProducts.map((p) => ({ slug: p.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (slug === royalArchiveSlug) return { title: royalArchiveTitle, description: royalArchiveDescription, alternates: { canonical: `/products/${royalArchiveSlug}/` } };
  const p = findProduct(slug);
  if (!p) return {};
  if (slug === sagaSakura.slug) return {
    title: sagaSakura.searchTitle, description: sagaSakura.summary,
    alternates: { canonical: sagaSakura.path },
    openGraph: { title: sagaSakura.title, description: sagaSakura.shareDescription, url: sagaSakura.path, siteName: site.name, locale: "ko_KR", type: "website", images: [sagaSakura.shareImage] },
    twitter: { card: "summary_large_image", title: sagaSakura.title, description: sagaSakura.shareDescription, images: [sagaSakura.shareImage] },
  };
  return {
    title: `${p.title} | 골프투어 상품`,
    description: p.summary,
    alternates: { canonical: `/products/${slug}/` },
    openGraph: { images: p.photoPending ? [] : [{ url: p.thumb, alt: p.thumbCaption || p.title }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === royalArchiveSlug) return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd(royalArchiveTitle, `/products/${royalArchiveSlug}/`, royalArchiveDescription)) }} />
    <section id="quote" className="mx-auto max-w-6xl px-5 py-14 scroll-mt-24">
      <h1 className="headline text-3xl mb-4">{royalArchiveTitle}</h1>
      <p className="text-mute mb-6">{royalArchiveDescription}</p>
      <div className="flex flex-wrap gap-3"><Link href="/promotion/" className="btn btn-light">행사 기록 보기</Link><Link href="/overseas/vietnam/?flexible=1#quote" className="btn btn-royal">베트남 골프여행 맞춤 견적</Link></div>
    </section>
  </>;
  const p = findProduct(slug);
  if (!p) notFound();
  if (slug === sagaSakura.slug) return <SagaSakuraPage />;

  const others = publishedProducts.filter((x) => x.slug !== slug && x.country === p.country).slice(0, 3);

  const crumbLd = breadcrumbLd([
    { name: "골프투어 상품", path: "/products/" },
    { name: p.title, path: `/products/${slug}/` },
  ]);

  const pageLd = webPageLd(p.title, `/products/${slug}/`, p.summary);

  // 가격이 숫자로 표기된 경우에만 Offer 금액을 넣는다 (견적 문의는 제외)
  const priceNumber = Number(p.price.replace(/[^0-9]/g, ""));
  const productLd = {
    "@context": "https://schema.org",
    "@type": p.provider ? "TouristTrip" : "Product",
    name: p.title,
    description: p.summary,
    ...(p.photoPending ? {} : { image: `${site.domain}${p.thumb}` }),
    ...(p.provider ? { touristType: "골프여행", provider: { "@id": `${site.domain}/#organization` }, itinerary: { "@type": "Place", name: `${p.country} ${p.area}` } } : { brand: { "@id": `${site.domain}/#organization` } }),
    ...(!p.provider && priceNumber > 0 && {
      offers: {
        "@type": "Offer",
        price: priceNumber,
        priceCurrency: "KRW",
        url: `${site.domain}/products/${slug}/`,
      },
    }),
  };

  return <>
    {[crumbLd,pageLd,productLd].map((ld,i)=><script key={i} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld)}} />)}
    <div className="mx-auto max-w-6xl px-5 pt-6 pb-14">
      <nav aria-label="현재 위치" className="text-sm text-mute mb-5"><Link href="/products/">해외 골프상품</Link><span className="mx-2">/</span><Link href={countryHref(p.country)}>{p.country}</Link></nav>
      <section className="grid md:grid-cols-2 gap-6 sm:gap-9 mb-8 items-center">
        <ProductGallery product={p} priority />
        <div><p className="text-sm font-semibold text-royaldark mb-2">{p.country} · {p.area || "하노이·닌빈"} · {p.theme || "골프투어"}</p><h1 className="headline text-[26px] sm:text-[34px] leading-snug text-navy">{p.title}</h1><p className="mt-4 text-mute">{p.duration}</p>
          <div className="mt-6 rounded-2xl bg-white border border-line p-5"><p className="text-sm text-mute">항공 제외 · {p.priceFrom ? "1인 참고가" : "현지 일정 견적"}</p><p className="text-3xl font-bold text-royaldark mt-1">{p.price}</p><p className="text-sm text-mute mt-2">{p.priceFrom ? `${p.priceCheckedAt} 확인 · 출발일별 금액 재확인` : "선택한 날짜와 인원에 맞춰 견적서를 보내드려요."}</p></div>
          {p.scheduleNotice && <p className="mt-4 rounded-xl bg-blue-50 p-4 text-sm leading-relaxed">{p.scheduleNotice}</p>}
          {p.quoteNotice && <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm leading-relaxed"><strong className="block mb-1">항공 제외 구성 확인 필요</strong>{p.quoteNotice}</p>}
          <div className="flex flex-col sm:flex-row gap-3 mt-5"><a href="#quote" className="btn btn-royal flex-1">이 상품 무료 견적 요청</a><a href={site.phoneHref} className="btn btn-light">전화 상담</a></div><p className="mt-3 text-sm text-mute">날짜가 미정이어도 문의할 수 있어요. 접수 후 담당자가 견적서를 보내드립니다.</p><ProductActions slug={p.slug} title={p.title}/>
        </div>
      </section>
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,390px)] gap-6 items-start">
        <div className="min-w-0"><ProductDetails product={p}/><p className="text-xs text-mute mt-4 px-1">{p.provider ? "하나투어 공급 자료 기반 · 상담 및 견적: 에스티골프투어" : "에스티골프투어 상품 안내"}<br/>안내 확인일 {p.detailCheckedAt || p.updatedAt || p.postedAt}</p></div>
        <section id="quote" className="min-w-0 lg:sticky lg:top-24 scroll-mt-24"><h2 className="font-bold text-xl mb-3">내 일정으로 견적 받기</h2><QuoteForm type="overseas" inquiryProduct={{id:p.slug,title:p.title,country:p.country,area:p.area||"하노이·닌빈",duration:p.duration,notice:[p.quoteNotice,p.scheduleNotice].filter(Boolean).join(" ")}} /></section>
      </div>
      {others.length>0 && <section className="mt-14"><h2 className="headline text-2xl mb-5">같은 지역의 다른 여행</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{others.map(o=><ProductCard key={o.slug} product={o}/>)}</div></section>}
    </div>
  </>;
}
