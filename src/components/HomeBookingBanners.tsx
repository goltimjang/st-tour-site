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
      className={`group grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-3xl focus-visible:!outline-offset-[-4px] sm:grid-cols-[.8fr_1fr] sm:grid-rows-1 ${festa ? "bg-[#e6f2fc] text-[#003c39]" : "bg-[#EDF3FB]"}`}
    >
      <div className="relative aspect-[16/9] overflow-hidden sm:aspect-auto sm:min-h-64">
        <BookingImage src={photo.src} alt={photo.caption} fill sizes="(max-width: 639px) 100vw, 500px"
          className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
      </div>
      <div className="self-center p-5 max-[360px]:px-4 sm:p-6 lg:p-8">
        <p className={`mb-2 text-sm font-bold ${festa ? "text-[#a4092b]" : "text-[#0B3B82]"}`}>
          {festa ? `충북 보은 · ${winter.limit}` : "전북 익산 · 할인부킹"}
        </p>
        <h3>
          {course.name}<br />{festa ? "겨울 골프 페스타" : "티타임별 할인 요금"}
        </h3>
        {festa ? (
          <div className="mt-3 space-y-1 text-[15px] leading-relaxed sm:text-base">
            <p className="flex flex-wrap items-baseline gap-x-3 font-bold max-[360px]:gap-x-2">
              <span>그린피</span><span>주중 {winter.weekday}</span><span>주말 {winter.weekend}</span>
            </p>
            <p>2인·3인 카트비 <strong>1인 {winter.cart}</strong></p>
            <p className="flex flex-wrap gap-x-2 text-sm text-[#405870]"><span>{winter.period}</span><span>조기 마감 가능</span></p>
          </div>
        ) : (
          <p className="mt-3 text-[15px] leading-relaxed text-[#304662] sm:text-base">
            희망 날짜와 시간대를 알려주세요.<br />가능한 티타임과 그린피를 안내해 드립니다.
          </p>
        )}
        <span className={`btn mt-5 text-white max-sm:w-full max-sm:!px-2 ${festa ? "bg-[#ad082b]" : "bg-[#0B3B82]"}`}>
          {festa ? "행사 자세히 보기" : "티타임과 요금 문의"} <span aria-hidden="true">→</span>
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
    <section className="mx-auto max-w-6xl px-5 pb-6 lg:pb-8" aria-label="국내 할인부킹">
      {showWinter ? (
        <CountryProductCarousel label="할인부킹" banner>
          <BookingBanner course={songnisan} />
          <BookingBanner course={geumgang} />
        </CountryProductCarousel>
      ) : <BookingBanner course={geumgang} />}
    </section>
  );
}
