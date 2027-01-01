import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/data/site";
import { royalcc } from "@/data/royalcc";
import { breadcrumbLd, webPageLd } from "@/data/jsonld";
import Reveal from "@/components/Reveal";
import EventGallery from "@/components/EventGallery";

export const metadata: Metadata = {
  title: "로얄CC 클럽 페스티벌 2026 행사 종료 | 베트남 골프대회",
  description:
    "2026년 12월 13~17일 베트남 닌빈 로얄CC 클럽 페스티벌의 행사 일정과 현장 사진입니다. 행사는 종료되었으며 신규 문의는 베트남 골프여행 맞춤 견적으로 안내합니다.",
  alternates: { canonical: "/promotion/" },
  openGraph: {
    images: [{ url: "/og-promotion-20261110.png", width: 1200, height: 630, alt: "로얄CC 클럽 페스티벌 2026" }],
  },
  twitter: { card: "summary_large_image", images: ["/og-promotion-20261110.png"] },
};

// 페스티벌 Event 구조화 데이터 (royalccfestival.com 공식 게재 정보 기준)
const eventLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: royalcc.title,
  description:
    "2026년 12월 13~17일 베트남 닌빈 로얄CC에서 진행된 골프 페스티벌.",
  startDate: royalcc.start,
  endDate: royalcc.end,
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: `${site.domain}/og-promotion-20261110.png`,
  location: {
    "@type": "Place",
    name: "로얄CC (Royal Golf Course)",
    address: { "@type": "PostalAddress", addressLocality: "닌빈", addressCountry: "VN" },
  },
  performer: { "@type": "Person", name: "정민상", jobTitle: "KPGA 프로" },
  organizer: { "@id": `${site.domain}/#organization` },
};

const crumbLd = breadcrumbLd([{ name: "에스티행사", path: "/events/" }, { name: "로얄CC 클럽 페스티벌 2026", path: "/promotion/" }]);
const pageLd = webPageLd(
  "로얄CC 클럽 페스티벌 2026 | 베트남 하노이 골프 페스티벌",
  "/promotion/",
  "2026년 12월 13~17일에 진행된 로얄CC 클럽 페스티벌 일정과 현장 사진."
);

export default function PromotionPage() {
  const r = royalcc;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />

      {/* 히어로 */}
      <section className="relative bg-navydeep text-white overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <Image src="/images/royalcc.webp" alt="" fill priority sizes="100vw" className="object-cover object-center hero-bg" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(92deg, rgba(3,13,44,.9) 0%, rgba(3,13,44,.62) 55%, rgba(3,13,44,.22) 100%)" }} />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:py-24 hero-anim">
          <p className="eyebrow text-sky mb-3">베트남 하노이 · 닌빈</p>
          <span className="inline-block rounded-full bg-golddeep text-white text-[14px] font-black px-3.5 py-1.5 mb-5">종료</span>
          <h1 className="headline text-[30px] sm:text-[46px] mb-3 drop-shadow max-w-3xl">{r.title}</h1>
          <a href="#guest-pro" className="inline-flex min-h-11 items-center text-sky font-bold mb-2 underline underline-offset-4">정민상 프로 특별 초청 · 공개레슨</a>
          <p className="text-white/85 text-[16.5px] mb-1">{r.venue}</p>
          <p className="text-white/85 text-[16.5px] mb-6">{r.date} · {r.format}</p>
          <p className="mb-6 text-[15px] text-white/90">이 행사는 종료되어 참가 신청을 받지 않습니다.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
            <a href="#event-photos" className="btn flex-1 bg-white text-navy">행사 사진 보기</a>
            <Link href="/overseas/vietnam/?flexible=1#quote" className="btn btn-royal flex-1">베트남 골프여행 맞춤 견적</Link>
          </div>
        </div>
      </section>

      {/* 핵심 정보 */}
      <section className="mx-auto max-w-6xl px-5 -mt-6 relative z-10">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden bg-white border border-line shadow-soft divide-x divide-y lg:divide-y-0 divide-line">
            {[["일정", "3박 5일 · 12/13~17"], ["라운드", "총 54홀 (18홀 × 3일)"], ["숙박", "5성 리조트 · 풀빌라"], ["진행 상태", "행사 종료"]].map(([k, v]) => (
              <div key={k} className="px-5 py-4">
                <p className="eyebrow text-royal">{k}</p>
                <p className="text-[14.5px] font-bold mt-1">{v}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <nav className="product-section-nav" aria-label="상품 내용 바로가기"><div className="mx-auto max-w-6xl px-3 flex overflow-x-auto">
        {[["guest-pro", "정민상 프로"], ["itinerary", "일정"], ["course", "골프장"], ["stay", "숙소"], ["costs", "당시 포함 사항"], ["conditions", "행사 종료 안내"], ["quote", "새 일정 문의"]].map(([id, label]) => <a key={id} href={`#${id}`} className="text-navy hover:text-royaldark">{label}</a>)}
      </div></nav>

      {/* 소개 + 포스터 */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <div className="grid lg:grid-cols-[1fr_360px] gap-10 items-center">
          <Reveal>
            <p className="eyebrow text-royal mb-2"><Link href="/events/">에스티행사</Link> · 종료</p>
            <h2 className="headline text-2xl sm:text-3xl mb-5">로얄CC에서 함께한 3박 5일</h2>
            <p className="text-[16px] text-ink/85 leading-relaxed mb-3 max-w-2xl">2026년 12월 베트남 닌빈에서 진행된 골프 페스티벌의 일정과 현장 사진을 모았습니다.</p>
            <div className="grid grid-cols-2 gap-3 mt-7 max-w-xl">
              {r.intro.facts.map(([n, d]) => (
                <div key={n} className="rounded-xl border border-line bg-paper px-4 py-3.5">
                  <p className="font-display text-golddeep text-[19px]">{n}</p>
                  <p className="text-[13.5px] text-mute mt-0.5">{d}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(6,20,62,0.18)] border border-line mx-auto max-w-[360px]">
              <Image src={r.intro.poster} alt="로얄CC 클럽 페스티벌 2026 당시 포스터" fill sizes="360px" className="object-cover" />
            </div>
            <p className="mt-3 text-center text-sm text-mute">당시 행사 포스터 · 현재 참가 신청 불가</p>
          </Reveal>
        </div>
      </section>

      <section id="event-photos" className="product-section pb-14 sm:pb-20">
        <h2 className="headline mx-auto max-w-6xl px-5 mb-6 text-2xl sm:text-3xl">2026 로얄CC 클럽 페스티벌 현장</h2>
        <EventGallery royalOnly />
      </section>

      {/* 특별 초청 프로 */}
      <section id="guest-pro" aria-labelledby="guest-pro-title" className="product-section bg-[#edf1f5]">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
          <div className="grid md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[290px_minmax(0,1fr)] gap-8 lg:gap-14 items-center">
            <div className="relative h-[320px] md:h-[480px] min-w-0">
              <Image src={r.guestPro.image} alt="정민상 프로 프로필" fill sizes="(max-width: 767px) 240px, 290px" className="object-contain object-bottom" />
            </div>
            <div className="min-w-0">
              <p className="text-royaldark font-bold mb-3">로얄CC 클럽 페스티벌 특별 초청</p>
              <h2 id="guest-pro-title" className="headline text-3xl sm:text-4xl">{r.guestPro.name} 프로와 함께하는 라운드의 배움</h2>
              <p className="mt-3 text-lg font-semibold">{r.guestPro.title} · 쇼트게임 지도</p>
              <p className="mt-4 text-mute leading-relaxed max-w-2xl">골프여행에 배움의 즐거움을 더했습니다. 이 페스티벌에는 정민상 프로 공개레슨이 포함됐습니다.</p>
              <h3 className="font-bold text-lg mt-7 mb-3">주요 경력</h3>
              <ul className="space-y-2 text-[15px] sm:text-base">{r.guestPro.careers.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
          <div className="mt-9 pt-7 border-t border-navy/15">
            <h3 className="font-bold text-lg">주요 제자·지도 선수</h3>
            <div className="grid sm:grid-cols-3 gap-5 mt-4">{r.guestPro.students.map(group => <div key={group.tour}><p className="text-sm text-royaldark font-bold mb-1">{group.tour}</p><p className="font-semibold text-lg">{group.names.join(" · ")}</p></div>)}</div>
            <p className="text-xs text-mute mt-4">경력 및 지도 선수는 제공 프로필의 이력을 기준으로 소개합니다.</p>
          </div>
        </div>
      </section>

      {/* 골프장 */}
      <section id="course" className="product-section bg-navy text-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <Reveal>
            <p className="eyebrow text-sky mb-2">{r.course.eyebrow}</p>
            <h2 className="headline text-2xl sm:text-3xl mb-3">{r.course.title}</h2>
            <p className="text-white/75 max-w-2xl mb-9 leading-relaxed">{r.course.desc}</p>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-4 mb-10">
            {r.course.features.map((f, i) => (
              <Reveal key={f.tag} delay={i * 80}>
                <figure className="group relative aspect-[4/5] rounded-2xl overflow-hidden">
                  <Image src={f.img} alt={f.alt} fill sizes="(max-width: 640px) 100vw, 360px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navydeep/90 to-transparent px-4 pt-10 pb-4">
                    <span className="eyebrow text-sky">{f.tag}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="eyebrow text-sky mb-1">Course Moments</p>
            <p className="text-white/80 mb-5">낮부터 석양과 야간까지 달라지는 로얄CC의 풍경</p>
          </Reveal>
          <div className="grid grid-cols-3 gap-3 mb-12">
            {r.course.moments.map((m, i) => (
              <Reveal key={m.tag} delay={i * 80}>
                <figure className="relative aspect-[4/5] rounded-xl overflow-hidden">
                  <Image src={m.img} alt={m.alt} fill sizes="(max-width: 640px) 33vw, 360px" className="object-cover" />
                  <figcaption className="absolute left-2.5 bottom-2.5 rounded-md bg-navydeep/80 px-2 py-1 text-[11px] font-bold tracking-wide">{m.tag}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {r.course.points.map(([t, d], i) => (
              <Reveal key={t} delay={i * 60}>
                <div className="rounded-2xl bg-white/8 border border-white/12 p-6 h-full">
                  <p className="font-display text-sky text-[15px] mb-2">{String(i + 1).padStart(2, "0")}</p>
                  <p className="font-bold text-[17px] mb-1.5">{t}</p>
                  <p className="text-[14.5px] text-white/75 leading-relaxed">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <dl className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 rounded-2xl bg-white/6 border border-white/10 p-6">
              {r.course.facility.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[12.5px] font-bold text-sky mb-1">{k}</dt>
                  <dd className="text-[13.5px] text-white/80 leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 일정표 */}
      <section id="itinerary" className="product-section mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <Reveal>
          <p className="eyebrow text-royal mb-2">날짜별 일정</p>
          <h2 className="headline text-2xl sm:text-3xl mb-2">라운드와 여행이 자연스럽게 이어지는 3박 5일</h2>
          <p className="text-mute mb-8 max-w-2xl">닌빈 로얄CC에서 총 54홀을 라운드하고, 페스티벌 시상식과 하노이 자유시간까지 여유롭게 즐기는 일정입니다.</p>
        </Reveal>
        <ol className="space-y-3 max-w-3xl">
          {r.itinerary.map((d, i) => (
            <Reveal key={d.day} delay={i * 70}>
              <li>
                <details className="group rounded-xl border border-line bg-white open:shadow-soft">
                  <summary className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-5 p-5 cursor-pointer list-none">
                    <span className="font-display text-golddeep text-[15px] shrink-0 w-36">{d.day}</span>
                    <span className="text-[15.5px] flex-1">
                      <b className="block sm:inline sm:mr-2">{d.title}</b>
                      <span className="text-ink/75">{d.plan}</span>
                    </span>
                    <span className="text-[13px] font-bold text-royal shrink-0 group-open:hidden">자세히 보기 +</span>
                    <span className="text-[13px] font-bold text-mute shrink-0 hidden group-open:inline">접기 −</span>
                  </summary>
                  <div className="border-t border-line px-5 py-4 sm:pl-[calc(9rem+1.25rem)]">
                    <ul className="space-y-1.5 text-[14.5px]">
                      {d.steps.map(([t, s]) => (
                        <li key={t + s} className="flex gap-3">
                          <span className="font-display text-golddeep w-14 shrink-0">{t}</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-[13px] text-mute">식사 {d.meals} · 숙박 {d.stay}</p>
                  </div>
                </details>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* 숙소 */}
      <section id="stay" className="product-section bg-white border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <Reveal>
            <p className="eyebrow text-royal mb-2">{r.stay.eyebrow}</p>
            <h2 className="headline text-2xl sm:text-3xl mb-3">{r.stay.title}</h2>
            <p className="text-mute max-w-2xl mb-8 leading-relaxed">{r.stay.desc}</p>
          </Reveal>
          <Reveal>
            <figure className="relative aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden mb-4">
              <Image src={r.stay.hero.img} alt={r.stay.hero.alt} fill sizes="(max-width: 1152px) 100vw, 1152px" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navydeep/85 to-transparent text-white px-6 pt-12 pb-5">
                <span className="eyebrow text-sky block mb-1">{r.stay.hero.tag}</span>
                <span className="text-[14.5px]">{r.stay.hero.caption}</span>
              </figcaption>
            </figure>
          </Reveal>
          <div className="grid grid-cols-3 gap-3 mb-8">
            {r.stay.rooms.map((m, i) => (
              <Reveal key={m.tag} delay={i * 80}>
                <figure className="relative aspect-[4/5] rounded-xl overflow-hidden">
                  <Image src={m.img} alt={m.alt} fill sizes="(max-width: 640px) 33vw, 360px" className="object-cover" />
                  <figcaption className="absolute left-2.5 bottom-2.5 rounded-md bg-navydeep/80 text-white px-2 py-1 text-[11px] font-bold tracking-wide">{m.tag}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {r.stay.points.map(([t, d], i) => (
              <Reveal key={t} delay={i * 60}>
                <div className="rounded-2xl border border-line bg-paper p-6 h-full">
                  <p className="font-bold text-[16.5px] mb-1.5">{t}</p>
                  <p className="text-[14.5px] text-mute leading-relaxed">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 식사 */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <div className="grid lg:grid-cols-[420px_1fr] gap-8 items-center">
          <Reveal>
            <figure className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-soft">
              <Image src={r.dining.img} alt={r.dining.alt} fill sizes="(max-width: 1024px) 100vw, 420px" className="object-cover" />
            </figure>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow text-royal mb-2">{r.dining.eyebrow}</p>
            <h2 className="headline text-2xl sm:text-3xl mb-6">{r.dining.title}</h2>
            <ul className="space-y-3">
              {r.dining.items.map(([t, d]) => (
                <li key={t} className="flex gap-4 rounded-xl border border-line bg-white p-4">
                  <span className="text-royal font-black shrink-0" aria-hidden="true">✓</span>
                  <span>
                    <b className="block text-[15.5px]">{t}</b>
                    <span className="text-[14px] text-mute">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 선택 관광 */}
      <section className="bg-white border-y border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <Reveal>
            <p className="eyebrow text-royal mb-2">{r.tours.eyebrow}</p>
            <h2 className="headline text-2xl sm:text-3xl mb-3">{r.tours.title}</h2>
            <p className="text-mute max-w-2xl mb-8 leading-relaxed">{r.tours.desc}</p>
          </Reveal>
          <div className="grid lg:grid-cols-[1fr_1fr] gap-8 items-center">
            <Reveal>
              <figure className="relative aspect-[3/2] rounded-2xl overflow-hidden shadow-soft">
                <Image src={r.tours.img} alt={r.tours.alt} fill sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
              </figure>
            </Reveal>
            <div className="grid sm:grid-cols-2 gap-4">
              {r.tours.items.map(([tag, t, d, price], i) => (
                <Reveal key={t} delay={i * 60}>
                  <div className="rounded-2xl border border-line bg-paper p-5 h-full">
                    <p className="eyebrow text-royal mb-1">{tag}</p>
                    <p className="font-bold text-[16.5px] mb-1.5">{t}</p>
                    <p className="text-[14px] text-mute leading-relaxed mb-3">{d}</p>
                    <p className="font-display text-golddeep">{price}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 포함 · 불포함 · 안내 */}
      <section id="costs" className="product-section mx-auto max-w-6xl px-5 py-14 sm:py-20 grid md:grid-cols-2 gap-6">
        <Reveal>
          <div className="rounded-2xl border border-line bg-paper p-7 h-full">
            <h2 className="font-bold text-[18px] mb-4 text-golddeep">당시 여행 경비 포함 사항</h2>
            <ul className="space-y-2.5 text-[15px]">
              {r.includes.map((x) => (
                <li key={x} className="flex gap-2.5"><span className="text-royal font-black shrink-0" aria-hidden="true">·</span>{x}</li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="rounded-2xl border border-line bg-paper p-7 h-full">
            <h2 className="font-bold text-[18px] mb-4 text-mute">당시 별도 비용 및 이용 안내</h2>
            <ul className="space-y-2.5 text-[15px] mb-5">
              {r.excludes.map((x) => (
                <li key={x} className="flex gap-2.5"><span className="text-mute font-black shrink-0" aria-hidden="true">·</span>{x}</li>
              ))}
            </ul>
            <dl className="grid gap-2 text-[14px] border-t border-line pt-4">
              {r.extras.filter(([k]) => k !== "예약금" && k !== "별도 날짜").map(([k, v]) => (
                <div key={k} className="flex gap-3"><dt className="w-20 shrink-0 font-bold">{k}</dt><dd className="text-ink/80">{v}</dd></div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      {/* 시상 */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
          <Reveal>
            <p className="eyebrow text-sky mb-2">페스티벌 시상</p>
            <h2 className="headline text-2xl sm:text-3xl mb-2">총 1억원 상당의 프리미엄 시상품</h2>
            <p className="text-white/75 mb-9 max-w-2xl">라운드의 즐거움에 특별한 혜택을 더합니다. 오직 로얄CC 클럽 페스티벌에서만 경험할 수 있는 시상과 추억을 준비했습니다.</p>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-5">
            {r.awardsDetail.map((g, i) => (
              <Reveal key={g.group} delay={i * 90}>
                <div className="rounded-2xl bg-white/8 border border-white/12 p-6 h-full">
                  <p className="font-display text-sky text-[18px] mb-4">{g.group}</p>
                  <ul className="space-y-3">
                    {g.rows.map(([k, v]) => (
                      <li key={k} className="flex gap-3 text-[14.5px]">
                        <span className="font-bold shrink-0 w-24">{k}</span>
                        <span className="text-white/85">{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="text-[13px] text-white/85 mt-5">홀인원 수상자는 니어리스트 시상에서 제외됩니다. 세부 규정은 참가자에게 별도 안내합니다.</p>
        </div>
      </section>

      <section id="conditions" className="product-section mx-auto max-w-6xl px-5 py-12 sm:py-16">
        <div id="quote" className="scroll-mt-24 rounded-2xl border border-line bg-paper p-6 sm:p-9">
          <p className="eyebrow text-royal mb-2">행사 종료</p>
          <h2 className="headline text-2xl sm:text-3xl mb-3">다른 날짜의 베트남 골프여행을 찾으시나요?</h2>
          <p className="text-mute mb-5">위 일정과 비용은 2026년 12월 행사 기준입니다. 새 여행은 희망 일정과 인원에 맞춰 별도로 안내합니다.</p>
          <Link href="/overseas/vietnam/?flexible=1#quote" className="btn btn-royal">베트남 골프여행 맞춤 견적</Link>
        </div>
      </section>
    </>
  );
}
