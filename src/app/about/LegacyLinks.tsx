"use client";

import { useEffect } from "react";
import { aboutPages } from "@/data/about";

// Bookmarks of the former standalone pages may also target a year or the gallery.
export default function LegacyLinks({ section }: { section: keyof typeof aboutPages }) {
  useEffect(() => {
    const { search, hash } = window.location;
    const nested = section === "history" && /^#(history-(2015|2020|2024|2026)|posters|event-photos)$/.test(hash);
    window.location.replace("/about/" + search + (nested ? hash : "#" + section));
  }, [section]);
  return <a className="btn btn-royal" href={aboutPages[section].href}>회사소개에서 {aboutPages[section].label} 보기</a>;
}
