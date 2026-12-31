import type { Metadata } from "next";
import { aboutPages } from "@/data/about";
import { webPageLd } from "@/data/jsonld";
import LegacyLinks from "./LegacyLinks";

type Section = keyof typeof aboutPages;

export function sectionMetadata(section: Section): Metadata {
  return {
    title: aboutPages[section].label + " | 에스티골프투어",
    alternates: { canonical: "/about/" },
    robots: { index: false, follow: true },
  };
}

export default function AboutSection({ section }: { section: Section }) {
  const label = aboutPages[section].label;
  return <section className="mx-auto max-w-6xl px-5 py-16">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd("회사소개", "/about/", "에스티골프투어 회사소개")) }} />
    <h1 className="headline text-3xl mb-6">{label}</h1>
    <LegacyLinks section={section} />
  </section>;
}
