import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { winter } from "@/data/songnisan-winter";

export default function WinterFesta() {
  return (
    <section className="bg-linear-to-b from-[#e5f2ff] via-[#f6fbff] to-white text-[#003c39]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-2 pb-9 lg:pb-14">
        <Link href="/booking/" className="inline-block py-3 text-sm font-semibold">
          ← 할인부킹 골프장
        </Link>
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:mt-2">
          <div id="reservation" className="min-w-0 scroll-mt-24 lg:col-start-2 lg:row-start-1">
            <p className="text-sm font-bold text-[#ae0a2c]">{winter.limit} · 조기 마감 가능</p>
            <h1 className="headline mt-2 text-[clamp(1.5rem,7vw,2.4rem)]">{winter.title}</h1>
            <p className="mt-3 text-base sm:text-lg">
              둘이서도, 셋이서도 부담 없이 라운드하세요.
              <br />
              2인·3인 플레이 시 카트비는 <strong className="whitespace-nowrap">1인 {winter.cart}</strong>
            </p>
            <dl className="my-5 grid grid-cols-2 divide-x divide-white/30 rounded-xl bg-[#003c39] py-4 text-center text-white">
              {[
                ["주중", winter.weekday],
                ["주말", winter.weekend],
              ].map(([day, price]) => (
                <div key={day}>
                  <dt className="text-sm font-medium text-[#d5eff3]">{day} 그린피 (1인)</dt>
                  <dd className="mt-1 text-2xl sm:text-3xl font-extrabold leading-tight tabular-nums">
                    {price}
                  </dd>
                </div>
              ))}
            </dl>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2.5 leading-relaxed text-[#29454e]">
              <dt className="font-bold">행사 기간</dt>
              <dd>{winter.period}</dd>
              <dt className="font-bold">티타임</dt>
              <dd>{winter.teeTimes}</dd>
              <dt className="font-bold">노캐디</dt>
              <dd>{winter.noCaddie}</dd>
              <dt className="font-bold">예약금</dt>
              <dd>
                예약 시 그린피 중 <strong className="whitespace-nowrap">1인당 {winter.deposit}</strong>을 미리
                입금해 주세요.
              </dd>
            </dl>
            <div className="mt-5 border-t border-[#003c39]/20 pt-4">
              <p className="text-[15px]">
                희망 날짜와 시간대, 인원을 알려주시면 예약 가능한 티타임을 안내해 드립니다.
              </p>
              <a
                href={site.phoneHref}
                className="btn max-xl:!hidden mt-3 w-full bg-[#ad082b] text-white hover:bg-[#880820] !px-2"
              >
                전화로 예약하기 <span>{site.phone}</span>
              </a>
              <p className="mt-2 xl:text-center text-sm text-[#425961]">
                {site.name} · {site.company.phoneHours}
              </p>
            </div>
          </div>
          <a
            href={winter.poster}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto block w-full max-w-xl rounded-2xl shadow-lg lg:col-start-1 lg:row-start-1"
          >
            <Image
              src={winter.preview}
              width={1280}
              height={1600}
              loading="eager"
              alt={`${winter.title} 행사 포스터 원본 보기 (새 창)`}
              className="w-full h-auto rounded-2xl"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
