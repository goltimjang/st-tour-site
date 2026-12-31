import type { Metadata } from "next";
import CustomTour from "@/components/CustomTour";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";

export const metadata: Metadata = {
  title: "국내 골프투어 견적 | 전국 골프장 맞춤 패키지",
  description:
    "전국 500여 개 골프장에서 지역과 골프장을 고르면 예약 가능 여부를 확인해 맞춤 견적서를 보내드립니다. 티타임·숙박·이동까지 한 번에, 포함 내역이 명확한 조건 맞춤 국내 골프투어 견적.",
  alternates: { canonical: "/domestic/" },
};

const domesticFaqs = [
  {
    q: "주말 티타임도 구해주시나요?",
    a: "네, 주말·연휴 부킹도 상담합니다. 전국 골프장 네트워크로 해당 날짜의 티타임 확보 가능 여부를 확인해 알려드립니다. 주말은 자리가 빨리 마감되니 2~3주 전에 요청하시는 것이 좋습니다.",
  },
  {
    q: "2명이서도 국내 골프투어 견적을 받을 수 있나요?",
    a: "네, 부부·친구 2인 여행도 견적드립니다. 골프장에 따라 2인 플레이 가능 여부와 요금 조건이 다르므로, 조건에 맞는 골프장을 골라 안내해 드립니다.",
  },
  {
    q: "숙박 없이 라운드만 예약할 수도 있나요?",
    a: "네, 가능합니다. 당일 라운드 부킹부터 숙박 포함 1박 2일·2박 3일 패키지까지 원하는 형태로 견적드립니다. 견적 요청 시 '라운드만'을 선택하시면 됩니다.",
  },
  {
    q: "동호회·회사 단체도 진행하나요?",
    a: "네, 단체 골프투어와 골프대회 행사를 전문으로 합니다. 조편성, 시상식, 식사·연회까지 행사 전체를 대행하며, 인원과 날짜를 보내주시면 단체 조건으로 견적드립니다.",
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
const pageLd = webPageLd("국내 골프투어 견적 | 전국 골프장 맞춤 패키지", "/domestic/", "전국 500여 개 골프장에서 지역과 골프장을 고르면 예약 가능 여부를 확인해 맞춤 견적서를 보내드립니다.");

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
