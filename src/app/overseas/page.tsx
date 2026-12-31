import type { Metadata } from "next";
import CustomTour from "@/components/CustomTour";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";

export const metadata: Metadata = {
  title: "해외 골프투어 견적 | 일본골프투어·태국골프투어·베트남골프투어·중국골프투어",
  description:
    "일본·태국·베트남·중국·필리핀 등 14개국 해외 골프투어를 상담합니다. 항공권을 직접 예약하신 분은 현지 골프장과 숙소, 차량만 따로 견적을 받으실 수 있습니다.",
  alternates: { canonical: "/overseas/" },
};

const crumbLd = breadcrumbLd([{ name: "해외 골프투어", path: "/overseas/" }]);
const pageLd = webPageLd("해외 골프투어 견적 | 일본·태국·베트남 등 14개국", "/overseas/", metadata.description as string);

const overseasFaqs = [
  {
    q: "해외 골프투어 비용은 어떻게 정해지나요?",
    a: "같은 여행지라도 출발일과 인원, 숙소, 라운드 횟수에 따라 비용이 달라집니다. 견적서에는 항공권 포함 여부와 숙박비, 그린피를 구분해 표시합니다.",
  },
  {
    q: "항공권을 직접 예약해도 되나요?",
    a: "네. ‘항공 불포함 (직접 예약)’을 선택해 주세요. 도착편과 귀국편 시간을 알려주시면 그에 맞춰 현지 이동과 숙박, 라운드 일정을 짜 드립니다.",
  },
  {
    q: "여행지를 추천받을 수 있나요?",
    a: "네. ‘추천받기’를 선택하고 여행 시기와 1인당 예산을 알려주세요. 그때 라운드하기 좋은 여행지를 골라 일정과 비용을 비교해 드립니다.",
  },
  {
    q: "동호회나 회사의 해외 골프대회도 맡길 수 있나요?",
    a: "네. 소규모 친선 라운드부터 조 편성과 현지 시상식이 필요한 단체 대회까지 준비합니다. 참가 인원과 희망 날짜, 행사 계획을 알려주세요.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: overseasFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function OverseasPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <CustomTour type="overseas" faqs={overseasFaqs} />
    </>
  );
}
