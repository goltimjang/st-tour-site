import Brand from "../Brand";
import AboutSection, { sectionMetadata } from "../AboutSection";

export const metadata = sectionMetadata("brand");

export default function BrandPage() {
  return <AboutSection section="brand">
    <Brand />
  </AboutSection>;
}
