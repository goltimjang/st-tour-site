import styles from "./booking.module.css";
import tour from "@/components/Tour.module.css";
import type { Metadata } from "next";
import Image from "next/image";
import BookingImage from "@/components/BookingImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bookingCourses } from "@/data/booking-courses";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import BookingInquiryForm from "@/components/BookingInquiryForm";
import { site } from "@/data/site";
import AutoCarousel from "@/components/AutoCarousel";
import { winter, winterFaqs, winterSummary } from "@/data/songnisan-winter";
import WinterFesta from "./WinterFesta";

const bookingFaqs = [["문의하면 티타임이 바로 확정되나요?", "아니요. 가능한 티타임과 요금을 먼저 알려드립니다. 고객님이 조건을 확인하신 뒤 예약을 진행하며, 담당자의 확정 안내 전에는 티타임이 확보되지 않습니다."], ["언제나 할인 요금이 적용되나요?", "날짜와 시간대, 인원, 골프장 운영 상황에 따라 다릅니다. 원하시는 날짜에 할인이 가능한지, 실제로 내실 금액은 얼마인지 함께 확인해 드립니다."], ["시간대와 인원은 어떻게 선택하나요?", "1부·2부·3부 중 원하시는 시간대를 고르세요. 시간에 구애받지 않으시면 ‘시간대 무관’을 선택하시면 됩니다. 해당 날짜의 운영 시간과 3인·4인 또는 단체 예약 가능 여부를 확인해 드립니다."], ["변경·취소 조건은 어떻게 확인하나요?", "예약을 확정하기 전에 결제 방법과 골프장의 변경·취소 규정을 안내해 드립니다. 비가 올 때 경기를 진행하는 기준도 함께 확인해 주세요."]];
export function generateStaticParams() { return bookingCourses.map(c => ({ slug: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const c = bookingCourses.find(c => c.slug === slug); if (!c) return {};
  if (slug === winter.slug) {
    const title = `${winter.title} | 2인·3인 할인부킹`;
    const url = `/booking/${slug}/`;
    return {
      title, description: winterSummary, alternates: { canonical: url },
      openGraph: { title, url, description: winterSummary, images: [{ url: winter.poster, width: 2160, height: 2700, alt: winter.title }] },
      twitter: { card: "summary_large_image", title, description: winterSummary, images: [winter.poster] },
    };
  }
  if (c.bookingMode === "phone") return { title: `${c.name} 할인부킹 | 전화로 티타임·금액 확인 후 예약`, description: `${c.name} 할인부킹은 에스티골프투어 전화 예약으로 안내합니다. ${c.area} 코스와 시설 사진을 보고 희망 날짜·시간대·인원을 전화로 알려주세요.`, alternates: { canonical: `/booking/${slug}/` }, openGraph: { images: [{ url: c.photos[0].src, alt: c.photos[0].caption }] } };
  return { title: `${c.name} 할인부킹 | 날짜와 시간대별 요금 문의`, description: `${c.area} ${c.name}의 코스와 시설을 살펴보세요. 날짜와 시간대, 인원을 남겨 주시면 예약 가능한 티타임과 할인 요금을 안내해 드립니다.`, alternates: { canonical: `/booking/${slug}/` }, openGraph: { images: [{ url: c.photos[0].src, alt: c.photos[0].caption }] } };
}
export default async function BookingCoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const c = bookingCourses.find(c => c.slug === slug); if (!c) notFound();
  const phoneOnly = c.bookingMode === "phone";
  const isWinterFesta = slug === winter.slug;
  const faqs = isWinterFesta ? [...winterFaqs, bookingFaqs[3]] : phoneOnly ? [["어떻게 예약하나요?", "전화로 예약하기 버튼을 누르면 에스티골프투어로 연결됩니다. 희망 날짜·시간대·인원을 알려주시면 티타임과 금액을 안내하고 예약을 진행합니다. 최종 예약 확정 안내를 확인해주세요."], ...bookingFaqs.slice(1)] : bookingFaqs;
  return <div className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map(([q,a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd(isWinterFesta ? winter.title : `${c.name} 할인부킹`, `/booking/${slug}/`, isWinterFesta ? winterSummary : c.summary)) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: "할인부킹", path: "/booking/" }, { name: c.name, path: `/booking/${slug}/` }])) }} />
    {isWinterFesta ? <WinterFesta /> : <>
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <Link href="/booking/" className={styles.back}>← 할인부킹 골프장</Link>
          <div className={styles.overview}>
            <div className={styles.title}>
              <p className={tour.method}>{c.area} · {phoneOnly ? "전화 예약" : "온라인 문의"}</p>
              <div className={styles.identity}>
                {c.logo && <Image src={c.logo} alt="" width={48} height={42} />}
                <h1>{c.name}</h1>
              </div>
            </div>
            <div className={styles.coursePhoto}>
              <BookingImage src={c.photos[0].src} alt={c.photos[0].caption} fill priority
                sizes="(max-width: 959px) 100vw, 600px" className="object-cover" />
            </div>
            <div className={styles.intro}>
              <h2>금강을 따라 펼쳐지는 두 코스</h2>
              <p>라운드 날짜와 시간대, 인원을 남겨 주시면 예약 가능한 티타임을 확인해 드립니다.</p>
              <div className={styles.fees}>
                <h3>할인 요금과 별도 비용</h3>
                <p>날짜와 시간대, 인원에 따라 할인 여부와 요금이 달라집니다. 그린피 외에 카트비, 캐디피, 식사비가 포함되는지 항목별로 알려드립니다.</p>
              </div>
              <ol className={styles.steps}>
                {["날짜와 시간 선택", "티타임과 요금 확인", "예약 진행"].map((text, i) =>
                  <li key={text}><span aria-hidden="true">0{i + 1}</span>{text}</li>
                )}
              </ol>
              <a href={phoneOnly ? site.phoneHref : "#quote"} className="btn btn-royal mt-6 w-full max-xl:!hidden">
                {phoneOnly ? "전화로 예약하기" : "티타임과 요금 문의"}
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.inquiry}>
        <div className={styles.wrap} id={phoneOnly ? "reservation" : "quote"}>
          {phoneOnly ? <div className="rounded-3xl border border-line bg-white p-6 sm:p-8 shadow-soft lg:sticky lg:top-24"><p className="eyebrow text-[#0B3B82]">에스티골프투어 전화 예약</p><h2 className="headline text-2xl mt-3">가고 싶은 날짜,<br />전화 한 통으로 확인하세요.</h2><p className="text-mute mt-4">희망 날짜와 시간대, 인원을 알려주세요. 가능한 티타임과 할인 금액을 확인하고 예약을 도와드립니다.</p><ul className="my-6 space-y-3 rounded-2xl bg-paper p-5 text-sm"><li>01 · 희망 날짜와 시간대</li><li>02 · 이용 인원과 팀 수</li><li>03 · 이용 금액과 포함·별도 비용 확인</li></ul><a href={site.phoneHref} className="btn btn-royal w-full">전화로 예약하기</a><p className="text-center font-bold text-xl mt-4">{site.phone}</p><p className="text-xs text-mute mt-3">전화 상담 · {site.company.hours.split(" (")[0]}</p><p className="text-sm text-mute mt-5">전화 연결 후 담당자의 최종 예약 확정 안내를 확인해주세요. 날짜·시간대별 할인 적용과 잔여 티타임은 달라질 수 있습니다.</p></div> : <BookingInquiryForm course={{ name: c.name, slug: c.slug }} />}
        </div>
      </section>
    </>}
    <section className={styles.facilities}>
      <div className={styles.wrap}>
        <h2>{isWinterFesta ? "속리산CC 코스와 클럽하우스" : "포세븐 금강CC 코스와 시설"}</h2>
        <div className={styles.gallery}>
          <AutoCarousel label={`${c.name} 시설 사진`} variant="photos">
            {c.photos.map(p => <figure key={p.src}>
              <BookingImage src={p.src} alt={p.caption} width={700} height={460}
                sizes="(max-width: 639px) 85vw, 550px" className="w-full aspect-[3/2] object-cover" />
            </figure>)}
          </AutoCarousel>
          <p className={styles.address}>
            {c.address}
            <a href={c.officialUrl} target="_blank" rel="noopener noreferrer">골프장 공식 안내 <span aria-hidden="true">↗</span></a>
          </p>
        </div>
        <div className={styles.features}>
          {c.features.map(f => <div key={f.title}><h3>{f.title}</h3><p>{f.text}</p></div>)}
        </div>
      </div>
    </section>
    <section className={styles.faq}>
      <div className={styles.wrap}>
        <div>
          <h2>자주 묻는 질문</h2>
          <a href={phoneOnly ? site.phoneHref : "#quote"} className="btn btn-royal mt-6 max-xl:!hidden">
            {phoneOnly ? "전화로 예약하기" : "티타임과 요금 문의"}
          </a>
        </div>
        <div className={styles.questions}>
          {faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </div>
    </section>
  </div>;
}
