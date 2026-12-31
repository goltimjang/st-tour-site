import styles from "./booking.module.css";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { winter } from "@/data/songnisan-winter";

export default function WinterFesta() {
  return (
    <section className={styles.winter}>
      <div className={styles.wrap}>
        <Link href="/booking/" className={styles.back}>
          ← 할인부킹 골프장
        </Link>
        <div className={styles.festa}>
          <div id="reservation" className={styles.offer}>
            <p className={styles.limit}>{winter.limit} · 조기 마감 가능</p>
            <h1 className={styles.eventTitle}>{winter.title}</h1>
            <p className={styles.cart}>
              이번 겨울에는 두 분도 예약할 수 있습니다.
              <br />
              2인·3인 카트비는 <strong className="whitespace-nowrap">1인 {winter.cart}</strong>
            </p>
            <dl className={styles.prices}>
              {[
                ["주중", winter.weekday],
                ["주말", winter.weekend],
              ].map(([day, price]) => (
                <div key={day}>
                  <dt className="text-sm font-medium text-white">{day} 그린피 (1인)</dt>
                  <dd>
                    {price}
                  </dd>
                </div>
              ))}
            </dl>
            <dl className={styles.terms}>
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
            <div className={styles.contact}>
              <p>
                전화로 날짜와 시간대, 인원을 알려주시면 남은 티타임을 확인해 드립니다.
              </p>
              <a
                href={site.phoneHref}
                className="btn max-xl:!hidden mt-3 w-full btn-royal !px-2"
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
            className={styles.poster}
          >
            <Image
              src={winter.preview}
              width={1280}
              height={1600}
              loading="eager"
              alt={`${winter.title} 행사 포스터 원본 보기 (새 창)`}
              className="w-full h-auto"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
