"use client";

import { useEffect } from "react";
import { aboutPages } from "@/data/about";

// Old links used fragment identifiers, which are never sent to the static host.
export default function LegacyLinks() {
  useEffect(() => {
    const forward = () => {
      const id = window.location.hash.slice(1);
      const section = Object.entries(aboutPages).find(([key]) => key === id);
      if (section) {
        window.location.replace(section[1].href + window.location.search);
      } else if (/^(history-(2015|2020|2024|2026)|posters|event-photos)$/.test(id)) {
        window.location.replace(aboutPages.history.href + window.location.search + window.location.hash);
      }
    };
    forward();
    window.addEventListener("hashchange", forward);
    return () => window.removeEventListener("hashchange", forward);
  }, []);
  return null;
}
