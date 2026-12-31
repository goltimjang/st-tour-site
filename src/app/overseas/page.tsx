import type { Metadata } from "next";
import CustomTour from "@/components/CustomTour";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";

export const metadata: Metadata = {
  title: "해외 골프투어 견적 | 일본골프투어·태국골프투어·베트남골프투어·중국골프투어",
  description:
    "일본골프투어, 태국골프투어, 베트남골프투어, 중국골프투어, 필리핀골프투어 등 14개국 해외 골프투어를 항공·숙박·라운드·차량까지 묶어 예약 가능 여부를 확인해 맞춤 견적으로 보내드립니다. 포함 내역이 명확한 조건 맞춤 견적.",
  alternates: { canonical: "/overseas/" },
};

const crumbLd = breadcrumbLd([{ name: "해외 골프투어", path: "/overseas/" }]);
const pageLd = webPageLd("해외 골프투어 견적 | 일본·태국·베트남 등 14개국", "/overseas/", "항공·숙박·그린피·차량을 묶은 해외 골프투어 맞춤 견적을 예약 가능 여부를 확인해 보내드립니다.");

const overseasFaqs = [
  {
    q: "해외 골프투어 비용은 얼마부터 가능한가요?",
    a: "국가와 시즌, 숙박 수준에 따라 다릅니다. 상품별 항공 포함 여부와 숙박·라운드 구성에 따라 달라지며, 인원·날짜·숙박 수준을 보내주시면 예약 가능 여부를 확인해 항공·숙박·그린피가 포함된 정확한 견적서를 보내드립니다.",
  },
  {
    q: "항공권을 직접 예약해도 되나요?",
    a: "네, 항공 불포함 견적도 가능합니다. 마일리지나 저가 항공을 직접 예약하시고, 현지 골프장·숙박·차량만 저희가 준비해 드릴 수 있습니다. 견적 요청 시 '항공 불포함'을 선택하시면 됩니다.",
  },
  {
    q: "어느 나라로 가야 할지 모르겠어요. 추천해 주시나요?",
    a: "네, 시기와 예산을 알려주시면 그 조건에 맞는 국가를 골라 비교 견적으로 안내해 드립니다. 예를 들어 겨울에는 동남아, 봄·가을에는 일본이 라운드하기 좋은 식으로 시즌에 맞춰 추천해 드립니다.",
  },
  {
    q: "동호회나 회사 단체 해외 골프투어도 진행하나요?",
    a: "네, 소그룹부터 동호회·기업 단체까지 견적드립니다. 단체 조편성과 현지 시상 행사까지 대행한 경험이 있으며, 인원과 희망 시기를 보내주시면 단체 조건으로 안내해 드립니다.",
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
