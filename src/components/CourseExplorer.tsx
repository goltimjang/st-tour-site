"use client";

import { useEffect, useMemo, useState } from "react";
import coursesData from "@/data/golf-courses.json";
import pointsData from "@/data/course-points.json";
import KoreaMap, { type Point } from "@/components/KoreaMap";
import PickedBar from "@/components/PickedBar";
import { usePicked } from "@/lib/picked";
import { courseDetail, courseLink } from "@/data/course-meta";

type Course = { name: string; sido: string; city: string; region: string; type: string | null };
const courses = coursesData as Course[];
const points = pointsData as Point[];

const REGION_ORDER = ["수도권", "강원", "충청", "호남", "영남", "제주"];
const TYPES = ["전체", "대중제", "회원제"] as const;
const SHIFTS = ["전체", "2부제", "3부제"] as const;

/** 권역별 한 줄 소개 (일반 고객이 감을 잡도록) */
const REGION_NOTE: Record<string, string> = {
  수도권: "서울에서 1~2시간 거리의 코스라면 당일 라운드로 다녀오기 좋습니다.",
  강원: "산악 코스에서 여름 라운드를 즐기고 가까운 리조트에서 가족과 쉬어 가세요.",
  충청: "여러 지역에서 출발하는 팀이 모여 라운드하기 좋은 곳입니다.",
  호남: "겨울 라운드를 계획하신다면 비교적 온화한 남해안 코스를 살펴보세요.",
  영남: "부산과 경남에서는 해안 코스를 돌고 온천에 들르는 일정도 가능합니다.",
  제주: "제주 도착 시간과 돌아가는 항공편에 맞춰 첫날과 마지막 날의 코스를 정합니다.",
};

export default function CourseExplorer() {
  const [region, setRegion] = useState("전체");
  const [ctype, setCtype] = useState<(typeof TYPES)[number]>("전체");
  const [shift, setShift] = useState<(typeof SHIFTS)[number]>("전체");
  const [noCaddieOnly, setNoCaddieOnly] = useState(false);
  const [sido, setSido] = useState("전체");
  const [q, setQ] = useState("");
  const [limit, setLimit] = useState(24);
  const picked = usePicked("domestic");

  // 헤더 검색에서 넘어온 경우 검색어를 바로 적용
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const v = p.get("q"); const r = p.get("region");
      if (v) { setQ(v); setRegion("전체"); }
      else if (r && REGION_ORDER.includes(r)) setRegion(r);
    } catch {}
  }, []);

  const reset = () => { setSido("전체"); setLimit(24); };

  const sidos = useMemo(() => {
    const inRegion = region === "전체" ? courses : courses.filter((c) => c.region === region);
    return ["전체", ...Array.from(new Set(inRegion.map((c) => c.sido))).sort((a, b) => a.localeCompare(b, "ko"))];
  }, [region]);

  const filtered = useMemo(() => {
    let list = courses;
    if (region !== "전체") list = list.filter((c) => c.region === region);
    if (ctype !== "전체") list = list.filter((c) => c.type === ctype);
    if (sido !== "전체") list = list.filter((c) => c.sido === sido);
    if (shift !== "전체") list = list.filter((c) => courseDetail(c.name)?.shifts?.includes(shift));
    if (noCaddieOnly) list = list.filter((c) => courseDetail(c.name)?.noCaddie);
    const term = q.trim().replace(/\s/g, "");
    if (term) list = list.filter((c) => (c.name + c.city + c.sido).replace(/\s/g, "").includes(term));
    return [...list].sort(
      (a, b) =>
        REGION_ORDER.indexOf(a.region) - REGION_ORDER.indexOf(b.region) ||
        a.sido.localeCompare(b.sido, "ko") ||
        a.name.localeCompare(b.name, "ko")
    );
  }, [region, ctype, sido, shift, noCaddieOnly, q]);

  const regionCount = (r: string) => courses.filter((c) => c.region === r).length;

  /** 현재 권역·운영형태 범위에서 조건에 해당하는 골프장 수 */
  const scoped = () => {
    let base = courses;
    if (region !== "전체") base = base.filter((c) => c.region === region);
    if (ctype !== "전체") base = base.filter((c) => c.type === ctype);
    return base;
  };
  const shiftCount = (val: string) => scoped().filter((c) => courseDetail(c.name)?.shifts?.includes(val)).length;
  const noCaddieCount = scoped().filter((c) => courseDetail(c.name)?.noCaddie).length;

  return (
    <>
    <div className="rounded-2xl border border-line bg-white overflow-hidden shadow-soft">
      {/* 권역 내비게이션 + 지도 */}
      <div className="bg-navy text-white p-6 sm:p-8">
        <h3 className="headline text-[22px] sm:text-[26px] mb-1.5">전국 골프장 지도</h3>
        <p className="text-[14px] text-white/70 mb-6">
          문화체육관광부에 등록된 골프장 {courses.length}곳을 지도에 표시했습니다.
          지역을 선택하면 아래에 목록이 뜨고, 지도 위의 점을 누르면 골프장 이름이 보입니다.
        </p>

        {/* 권역 버튼: 상단 가로 배치 */}
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mb-6">
          <button
            type="button"
            onClick={() => { setRegion("전체"); reset(); }}
            aria-pressed={region === "전체"}
            className={`rounded-xl px-2 py-3 text-center transition-colors ${
              region === "전체" ? "bg-white text-navy font-bold" : "bg-white/10 hover:bg-white/20 text-white"
            }`}
          >
            <span className="block text-[15px] font-bold leading-tight">전국</span>
            <span className="block text-[12px] opacity-70 leading-tight mt-0.5">{courses.length}곳</span>
          </button>
          {REGION_ORDER.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => { setRegion(r); reset(); }}
              aria-pressed={region === r}
              className={`rounded-xl px-2 py-3 text-center transition-colors ${
                region === r ? "bg-white text-royal font-bold" : "bg-white/10 hover:bg-white/20 text-white"
              }`}
            >
              <span className="block text-[15px] font-bold leading-tight">{r}</span>
              <span className="block text-[12px] opacity-70 leading-tight mt-0.5">{regionCount(r)}곳</span>
            </button>
          ))}
        </div>

        {region !== "전체" && REGION_NOTE[region] && (
          <p className="text-center text-[14.5px] text-white/80 mb-5 leading-relaxed">
            <b className="text-sky">{region}</b> · {REGION_NOTE[region]}
          </p>
        )}

        {/* 지도: 가운데 크게 */}
        <div className="mx-auto w-full max-w-[520px]">
          <KoreaMap points={points} region={region} onRegion={(r) => { setRegion(r); reset(); }} picked={picked} />
          <div className="flex items-center justify-center gap-5 text-[12.5px] text-white/70 mt-3">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#f0b429] ring-1 ring-white/60" /> 대중제
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#0b1f4d] ring-1 ring-white/60" /> 회원제
            </span>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        {/* 조건 필터 */}
        <div className="space-y-3 mb-5">
          <FilterRow label="운영 형태">
            {TYPES.map((t) => (
              <Chip key={t} on={ctype === t} onClick={() => { setCtype(t); setLimit(24); }}>
                {t === "전체" ? "전체" : t}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow label="부제">
            {SHIFTS.map((s) => {
              const n = s === "전체" ? null : shiftCount(s);
              return (
                <Chip key={s} on={shift === s} disabled={n === 0} onClick={() => { setShift(s); setLimit(24); }}>
                  {s}{n !== null && <span className="opacity-60 ml-1">{n}</span>}
                </Chip>
              );
            })}
          </FilterRow>
          <FilterRow label="캐디">
            <Chip on={noCaddieOnly} disabled={noCaddieCount === 0} onClick={() => { setNoCaddieOnly(!noCaddieOnly); setLimit(24); }}>
              노캐디<span className="opacity-60 ml-1">{noCaddieCount}</span>
            </Chip>
          </FilterRow>
          <div className="flex flex-wrap gap-2.5 pt-1">
            {sidos.length > 2 && (
              <select
                className="field !w-auto !min-h-[42px] !py-1 text-[14px]"
                value={sido}
                onChange={(e) => { setSido(e.target.value); setLimit(24); }}
                aria-label="시·도 선택"
              >
                {sidos.map((s) => (
                  <option key={s} value={s}>{s === "전체" ? "시·도 전체" : s}</option>
                ))}
              </select>
            )}
            <input
              className="field flex-1 min-w-[200px] !min-h-[42px] !py-1 text-[15px]"
              value={q}
              onChange={(e) => { setQ(e.target.value); setLimit(24); }}
              placeholder="골프장 이름 검색"
              aria-label="골프장 검색"
            />
          </div>
        </div>

        {(shift !== "전체" || noCaddieOnly) && (
          <p className="text-[13px] text-mute bg-paper rounded-lg px-3.5 py-2.5 mb-3 leading-relaxed">
            골프장 공식 안내를 기준으로 표시했습니다. <b>티타임과 노캐디 이용 여부는 계절과 요일에 따라 달라집니다.</b>
            원하시는 날짜에 이용할 수 있는지 확인한 뒤 견적서에 안내합니다.
            목록에 없는 골프장은 견적 요청서에 이름을 적어 주세요.
          </p>
        )}

        <p className="text-[13px] text-mute mb-3">
          {region === "전체" ? "전국" : region}
          {ctype === "전체" ? "" : ` · ${ctype}`}
          {shift === "전체" ? "" : ` · ${shift}`}
          {noCaddieOnly ? " · 노캐디" : ""} · <b className="text-ink">{filtered.length}곳</b>
        </p>

        {filtered.length === 0 ? (
          <p className="py-10 text-center text-mute text-[15px]">
            검색 결과가 없습니다. 선택한 조건을 줄이거나 견적 요청서에 골프장 이름을 적어 주세요.
          </p>
        ) : (
          <>
            <ul data-course-list className="grid md:grid-cols-2 gap-x-8 border-t border-line">
              {filtered.slice(0, limit).map((c) => {
                const d = courseDetail(c.name);
                const link = courseLink(c.name);
                return (
                  <li key={`${c.name}-${c.sido}-${c.city}`} className="flex items-center justify-between gap-3 py-3.5 border-b border-line">
                    <div className="min-w-0">
                      <p className="font-semibold text-[15.5px] [overflow-wrap:anywhere]">{c.name}</p>
                      <p className="text-[12.5px] text-mute mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span>{c.sido} {c.city}</span>
                        {c.type && (
                          <Tag tone={c.type === "회원제" ? "navy" : "gold"}>{c.type}</Tag>
                        )}
                        {d?.holes && <Tag tone="plain">{d.holes}홀</Tag>}
                        {d?.shifts?.map((s) => <Tag key={s} tone="plain">{s}</Tag>)}
                        {d?.noCaddie && <Tag tone="green">노캐디 가능</Tag>}
                      </p>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => picked.toggle(c.name, { region: c.region })}
                        aria-pressed={picked.has(c.name)}
                        className={`choice !min-h-[38px] !px-3 text-[13px] ${picked.has(c.name) ? "!bg-royal !text-white !border-royal" : ""}`}
                        title="견적에 담기"
                      >
                        {picked.has(c.name) ? "담김 ✓" : "담기"}
                      </button>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="choice !min-h-[38px] !px-3 text-[13px]"
                        title={link.official ? "골프장 공식 홈페이지" : "네이버에서 이 골프장 검색"}
                      >
                        {link.official ? "공식 홈페이지" : "정보 검색"}
                      </a>
                    </div>
                  </li>
                );
              })}
            </ul>
            {filtered.length > limit && (
              <button type="button" className="btn btn-light w-full mt-4" onClick={() => setLimit(limit + 48)}>
                더 보기 ({filtered.length - limit}곳 남음)
              </button>
            )}
          </>
        )}
      </div>
    </div>
      <PickedBar kind="domestic" />
    </>
  );
}

/* ---------------- 소품 ---------------- */

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[13px] font-bold text-mute w-[58px] shrink-0">{label}</span>
      {children}
    </div>
  );
}

function Chip({
  on,
  onClick,
  disabled,
  children,
}: {
  on: boolean;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      className="choice !min-h-[38px] !px-3.5 text-[13.5px] disabled:opacity-35 disabled:cursor-not-allowed"
      data-on={on}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={on}
      title={disabled ? "이 조건으로 확인된 골프장이 아직 없습니다" : undefined}
    >
      {children}
    </button>
  );
}

function Tag({ tone, children }: { tone: "navy" | "gold" | "plain" | "green"; children: React.ReactNode }) {
  const cls =
    tone === "navy"
      ? "bg-navy/8 text-navy"
      : tone === "gold"
        ? "bg-gold/12 text-golddeep"
        : tone === "green"
          ? "bg-emerald-50 text-emerald-700"
          : "bg-paper text-mute";
  return <span className={`rounded px-1.5 py-0.5 text-[11px] font-bold ${cls}`}>{children}</span>;
}
