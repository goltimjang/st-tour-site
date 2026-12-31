"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { publishedProducts } from "@/data/products";
import { bookingCourses } from "@/data/booking-courses";
import { sagaSakura } from "@/data/saga-sakura";
import { site } from "@/data/site";

export default function FloatingContact() {
  const path = usePathname();
  const [keyboard, setKeyboard] = useState(false);
  useEffect(() => {
    const update = () => setKeyboard(!!window.visualViewport && window.innerHeight - window.visualViewport.height > 150);
    window.visualViewport?.addEventListener("resize", update);
    return () => window.visualViewport?.removeEventListener("resize", update);
  }, []);
  const product = publishedProducts.find((p) => path.replace(/\/$/, "") === `/products/${p.slug}`);
  if (product?.bookingMode === "phone") {
    return <nav className="contact-bar !grid-cols-1" aria-label="빠른 전화 상담">
      <a href={site.phoneHref} className="btn btn-royal">{product.slug === sagaSakura.slug ? sagaSakura.inquiryLabel : `전화로 예약 문의 · ${site.phone}`}</a>
    </nav>;
  }
  const phoneBooking = bookingCourses.some(c => c.bookingMode === "phone" && path.replace(/\/$/, "") === `/booking/${c.slug}`);
  if (phoneBooking) return <nav className="contact-bar !grid-cols-1" aria-label="빠른 예약"><a href={site.phoneHref} className="btn whitespace-nowrap btn-royal" aria-label={`속리산CC 전화로 예약하기 ${site.phone}`}>전화 예약 · {site.phone}</a></nav>;
  if (path.replace(/\/$/, "") === "/booking") {
    return <nav className="contact-bar" aria-label="골프장별 빠른 예약">
      <Link href="/booking/fourseven-geumgang/#quote" className="btn btn-light">금강CC 문의</Link>
      <a href={site.phoneHref} className="btn btn-royal">속리산CC 전화</a>
    </nav>;
  }
  const booking = path.startsWith("/booking/");
  const target = booking ? "#quote" : product?.quoteUrl ?? (path === "/" ? "#quick-quote" : /^\/(domestic|overseas|promotion)(\/|$)/.test(path) ? "#quote" : "/#quick-quote");
  return <nav className={`contact-bar ${keyboard ? "contact-bar-hidden" : ""}`} aria-label="빠른 상담">
    <a href={site.phoneHref} className="btn btn-light">전화 상담</a>
    <Link href={target} className="btn btn-royal">{booking ? "할인 요금 문의" : product ? "이 상품 견적 요청" : "무료 견적"}</Link>
  </nav>;
}
