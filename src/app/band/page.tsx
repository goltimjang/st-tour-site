import TourHero from "@/components/TourHero";
import tour from "@/components/Tour.module.css";
import styles from "@/components/Guide.module.css";
import type { Metadata } from "next";
import Link from "next/link";
import { webPageLd } from "@/data/jsonld";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "밴드 멤버 안내 | 골프상품·할인부킹·맞춤 견적",
  description: "에스티골프투어 밴드 멤버를 위한 안내 페이지입니다. 골프상품과 할인부킹을 확인하고 국내외 맞춤 견적을 요청하세요.",
  alternates: { canonical: "/band/" },
  robots: { index: false }, // 밴드 유입 전용 랜딩: 검색 색인 불필요
};

export default function BandPage() {
  return (
    <div className={tour.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd("밴드 멤버 안내", "/band/", metadata.description as string)) }} />
      <TourHero title="밴드 멤버 안내" image="/images/destinations/japan.webp" alt="일본 골프여행 소개용 AI 연출 이미지">
        밴드에서 보신 골프여행을 찾아보세요.<br />견적 요청 시 밴드 멤버라고 적어주세요.
      </TourHero>
      <div className={tour.wrap + " pb-14"}>
        <nav aria-label="상품과 견적" className={styles.links}>
          <Link href="/products/"><strong>해외 골프상품</strong>나라별 골프장과 숙소, 여행 일정 비교</Link>
          <Link href="/booking/"><strong>국내 할인부킹</strong>포세븐 금강CC 문의 · 속리산CC 전화 예약</Link>
          <Link href="/overseas/#quote"><strong>해외 맞춤 견적</strong>항공편과 숙소, 라운드 일정 상담</Link>
          <Link href="/domestic/#quote"><strong>국내 맞춤 견적</strong>당일 라운드부터 숙박과 단체 행사까지</Link>
        </nav>
        <div className="mt-7 flex flex-wrap justify-between gap-4 font-semibold text-royal">
          <Link href="/promotion/#event-photos">종료된 로얄CC 페스티벌 사진 보기 →</Link>
          <a href={site.phoneHref}>전화 상담 {site.phone}</a>
        </div>
      </div>
    </div>
  );
}
