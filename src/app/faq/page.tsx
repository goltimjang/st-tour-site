import styles from "@/components/Guide.module.css";
import type { Metadata } from "next";
import Link from "next/link";
import { faqs } from "@/data/faq";
import { site } from "@/data/site";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";

export const metadata: Metadata = {
  title: "자주 묻는 질문 | 골프투어 견적 안내",
  description:
    "골프투어 견적은 어떻게 받나요? 비용은 얼마인가요? 2명도 가능한가요? 에스티골프투어 골프투어 견적에 대한 자주 묻는 질문과 답변을 모았습니다.",
  alternates: { canonical: "/faq/" },
};

const pageLd = webPageLd("자주 묻는 질문 | 골프투어 견적 안내", "/faq/", "골프투어 견적 절차, 비용 포함 범위, 취소 규정 등 자주 묻는 질문과 답변.");

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([{ name: "자주 묻는 질문", path: "/faq/" }])) }}
      />
      <section className={styles.guide + " " + styles.faq}>
        <h1>자주 묻는 질문</h1>
        <p className={styles.meta}>에스티골프투어 · {site.contentUpdated} 기준</p>
        <div className={styles.columns}>
          <div className={styles.questions}>
            {faqs.map(f => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <aside className={styles.contact}>
            <h2 className="headline">골프여행 상담</h2>
            <p className="text-pretty">{site.company.hours}</p>
            <a href={site.phoneHref} className="btn btn-light">전화 상담 {site.phone}</a>
            <Link href="/overseas/#quote" className="btn btn-outline">해외 맞춤 견적</Link>
            <Link href="/domestic/#quote" className="btn btn-outline">국내 맞춤 견적</Link>
          </aside>
        </div>
      </section>
    </>
  );
}
