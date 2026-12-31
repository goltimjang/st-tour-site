import AboutSection, { sectionMetadata } from "../AboutSection";

export const metadata = sectionMetadata("greeting");

export default function GreetingPage() {
  return <AboutSection section="greeting" />;
}
