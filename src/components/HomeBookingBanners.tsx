"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { bookingCourses } from "@/data/booking-courses";
import { winter } from "@/data/songnisan-winter";
import BookingImage from "./BookingImage";
import CountryProductCarousel from "./CountryProductCarousel";

const geumgang = bookingCourses.find(course => course.slug === "fourseven-geumgang")!;
const songnisan = bookingCourses.find(course => course.slug === winter.slug)!;

function BookingBanner({ course }: { course: typeof geumgang }) {
  const festa = course.slug === winter.slug;
  const photo = course.photos[0];
  return (
    <Link
      href={`/booking/${course.slug}/`}
      className={`group grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-3xl focus-visible:!outline-offset-[-4px] sm:grid-cols-[.8fr_1fr] sm:grid-rows-1 ${festa ? "bg-[#e6f2fc] text-[#003c39]" : "bg-[#edf3eb]"}`}
    >
      <div className="relative aspect-[16/9] overflow-hidden sm:aspect-auto sm:min-h-64">
        <BookingImage src={photo.src} alt={photo.caption} fill sizes="(max-width: 639px) 100vw, 500px"
          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
      </div>
      <div className="self-center p-5 sm:p-6 lg:p-8">
        <p className={`mb-2 text-sm font-bold ${festa ? "text-[#a4092b]" : "text-[#315d42]"}`}>
          {festa ? `충북 보은 · ${winter.limit}` : "전북 익산 · 할인부킹"}
        </p>
        <h2 className="headline text-2xl lg:text-3xl">
          {course.name}<br />{festa ? "겨울 골프 페스타" : "내 날짜의 할인 금액은?"}
        </h2>
        {festa ? (
          <div className="mt-3 text-sm leading-relaxed lg:text-base">
            <p className="font-bold">그린피 <span className="whitespace-nowrap">주중 {winter.weekday}</span> · <span className="whitespace-nowrap">주말 {winter.weekend}</span></p>
            <p>2인·3인 플레이 시 카트비 1인 {winter.cart}</p>
            <p>{winter.period} · 조기 마감 가능</p>
          </div>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-[#394d42] lg:text-base">
            일반 예약보다 부담을 낮출 수 있는 할인 혜택.<br />원하는 날짜와 희망 부를 남겨주세요.
          </p>
        )}
        <span className={`btn mt-5 text-white max-sm:w-full max-sm:!px-2 ${festa ? "bg-[#ad082b]" : "bg-[#315d42]"}`}>
          {festa ? "행사 자세히 보기" : "가능 여부 · 할인 금액 문의"} <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

export default function HomeBookingBanners() {
  const [showWinter, setShowWinter] = useState(true);

  useEffect(() => {
    let timer: number;
    function checkDeadline() {
      const remaining = winter.endsAt - Date.now();
      if (remaining <= 0) setShowWinter(false);
      else timer = window.setTimeout(checkDeadline, Math.min(remaining, 86_400_000));
    }
    checkDeadline();
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-5 pb-10" aria-label="국내 할인부킹">
      {showWinter ? (
        <CountryProductCarousel label="할인부킹" banner>
          <BookingBanner course={songnisan} />
          <BookingBanner course={geumgang} />
        </CountryProductCarousel>
      ) : <BookingBanner course={geumgang} />}
    </section>
  );
}
