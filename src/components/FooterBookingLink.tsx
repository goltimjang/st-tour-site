"use client";

import { usePathname } from "next/navigation";
import { sagaSakura } from "@/data/saga-sakura";
import { site } from "@/data/site";

export default function FooterBookingLink() {
  const pathname = usePathname();
  const isSaga = pathname.replace(/\/$/, "") === sagaSakura.path.slice(0, -1);

  return (
    <a href={isSaga ? site.phoneHref : "/#quick-quote"} className="footer-quote">
      {isSaga ? sagaSakura.inquiryLabel : "무료 견적받기"} <span aria-hidden="true">↗</span>
    </a>
  );
}
