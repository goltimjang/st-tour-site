import type { Metadata } from "next";
import CustomTour from "@/components/CustomTour";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";

export const metadata: Metadata = {
  title: "국내 골프투어 견적 | 전국 골프장 맞춤 패키지",
  description:
    "전국 500여 개 골프장 중 원하는 코스를 골라 국내 골프투어 견적을 받아보세요. 원하시는 날짜에 맞춰 티타임과 숙박, 이동 일정을 함께 조율합니다.",
  alternates: { canonical: "/domestic/" },
};

const domesticFaqs = [
  {
    q: "주말이나 연휴는 언제 문의하면 좋을까요?",
    a: "주말과 연휴에는 티타임이 일찍 마감되는 편이라 2~3주 전에 문의하시는 게 좋습니다. 원하시는 날짜를 알려주시면 남은 시간을 확인해 드립니다.",
  },
  {
    q: "두 명이 라운드할 수 있는 곳도 있나요?",
    a: "네. 2인 플레이가 가능한 골프장과 이용 요금을 확인해 드립니다. 원하시는 지역과 날짜를 알려주세요.",
  },
  {
    q: "숙박 없이 라운드만 예약할 수도 있나요?",
    a: "네. 숙박 여부에서 ‘아니요, 라운드만’을 선택하시면 당일 티타임을 알아봐 드립니다. 숙박을 원하시면 1박 2일이나 2박 3일 일정으로도 준비할 수 있습니다.",
  },
  {
    q: "동호회나 회사 골프대회도 준비해 주시나요?",
    a: "네. 참가 인원과 날짜에 맞춰 단체 티타임을 확인합니다. 조 편성부터 라운드 후 식사와 시상식, 연회까지 필요한 내용을 함께 알려주세요.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: domesticFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const crumbLd = breadcrumbLd([{ name: "국내 골프투어", path: "/domestic/" }]);
const pageLd = webPageLd("국내 골프투어 견적 | 전국 골프장 맞춤 패키지", "/domestic/", metadata.description as string);

export default function DomesticPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />
      <CustomTour type="domestic" faqs={domesticFaqs} />
    </>
  );
}
