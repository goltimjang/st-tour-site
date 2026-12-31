import type { Metadata } from "next";
import styles from "@/components/Tour.module.css";
import TourHero from "@/components/TourHero";
import BookingImage from "@/components/BookingImage";
import { site } from "@/data/site";
import Link from "next/link";
import { bookingCourses } from "@/data/booking-courses";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import { winter } from "@/data/songnisan-winter";

export const metadata: Metadata = {
  title: "할인부킹 | 포세븐 금강CC·속리산CC 예약 안내",
  description:
    "포세븐 금강CC는 온라인으로, 속리산CC는 전화로 문의하세요. 날짜와 시간대에 따라 예약 가능한 티타임과 할인 요금을 안내해 드립니다.",
  alternates: { canonical: "/booking/" },
};
export default function BookingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageLd("할인부킹", "/booking/", metadata.description as string)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd([{ name: "할인부킹", path: "/booking/" }])),
        }}
      />
      <div className={styles.landing}>
        <TourHero title="국내 할인부킹" image="/booking/songnisan/course-pond.webp" alt="속리산CC 연못과 코스 전경">
          라운드 날짜와 인원을 알려주세요.<br />남은 티타임과 할인 요금을 확인해 드립니다.
        </TourHero>
        <section className={styles.wrap + " " + styles.booking}>
          <h2 className="sr-only">할인부킹 골프장</h2>
          <div className={styles.clubs}>
            {bookingCourses.map(c => {
              const festa = c.slug === winter.slug;
              const href = `/booking/${c.slug}/`;
              return <article key={c.slug}>
                <Link href={href} className={styles.coursePhoto}>
                  <BookingImage src={c.photos[0].src} alt={c.photos[0].caption} fill sizes="(max-width: 767px) 100vw, 550px" className="object-cover" />
                  <span>{c.area}</span>
                </Link>
                <div className={styles.clubBody}>
                  <p className={styles.method}>{c.bookingMode === "phone" ? "전화 예약" : "온라인 문의"}</p>
                  <h3><Link href={href}>{festa ? winter.title : c.name}</Link></h3>
                  {festa ? <>
                    <p>{winter.period} · {winter.limit} · 조기 마감 가능</p>
                    <p><strong>그린피 주중 {winter.weekday} · 주말 {winter.weekend}</strong><br />2인·3인 플레이 시 카트비 1인 {winter.cart}</p>
                  </> : <>
                    <p>{c.summary}</p>
                    <p>원하시는 시간대의 그린피와 카트비, 그 밖에 드는 비용을 확인해 드립니다.</p>
                  </>}
                  <div className={styles.actions}>
                    {c.bookingMode === "phone"
                      ? <a href={site.phoneHref} className="btn btn-royal">전화로 예약하기</a>
                      : <Link href={`${href}#quote`} className="btn btn-royal">할인 요금 문의</Link>}
                    <Link href={href} className="btn btn-light">{festa ? "행사 자세히 보기" : "코스·시설 보기"}</Link>
                  </div>
                </div>
              </article>;
            })}
          </div>
          <p className={styles.note}>할인 여부와 남은 티타임은 날짜와 시간대에 따라 달라집니다. 담당자의 확정 안내를 받으셔야 예약이 완료됩니다.</p>
        </section>
      </div>
    </>
  );
}
