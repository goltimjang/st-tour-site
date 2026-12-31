"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "@/data/products";
import styles from "./Tour.module.css";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products, fixedCountry }: { products: Product[]; fixedCountry?: string }) {
  const [country, setCountry] = useState(fixedCountry ?? "전체");
  const [area, setArea] = useState("전체");
  const [departure, setDeparture] = useState("전체");
  const [theme, setTheme] = useState("전체");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("추천순");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = fixedCountry ?? q.get("country") ?? "전체";
    const selectedCountry = c === "전체" || products.some(p => p.country === c) ? c : "전체";
    setCountry(selectedCountry); setQuery(q.get("q") ?? "");
    const a = q.get("area"); if (a && products.some(p => p.area === a && (selectedCountry === "전체" || p.country === selectedCountry))) setArea(a);
    const d = q.get("departure"); if (d && products.some(p => p.departure?.includes(d))) setDeparture(d);
    const t = q.get("theme"); if (t === "파크골프" || t === "골프투어") setTheme(t);
    const s = q.get("sort"); if (s === "낮은 가격순" || s === "높은 가격순") setSort(s);
    setReady(true);
  }, [fixedCountry, products]);
  useEffect(() => {
    if (!ready) return;
    const q = new URLSearchParams(window.location.search);
    for (const [key, value] of [["q", query], ["country", fixedCountry ? "전체" : country], ["area", area], ["departure", departure], ["theme", theme], ["sort", sort]]) {
      if (value && value !== "전체" && value !== "추천순") q.set(key, value); else q.delete(key);
    }
    const search = q.toString();
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${search ? "?" + search : ""}${window.location.hash}`);
  }, [ready, query, country, area, departure, theme, sort, fixedCountry]);
  const countries = ["전체", ...new Set(products.map(p => p.country))];
  const areas = [...new Set(products.filter(p => country === "전체" || country === p.country).flatMap(p => p.area ? [p.area] : []))];
  const departures = [...new Set(products.flatMap(p => p.departure?.endsWith("출발") ? p.departure.replace("출발", "").split("/") : []))];
  const norm = (s: string) => s.replace(/\s/g, "").toLowerCase();
  const list = products.filter(p => (country === "전체" || p.country === country) && (area === "전체" || p.area === area) && (theme === "전체" || (p.theme ?? "골프투어") === theme) && (departure === "전체" || p.departure?.includes(departure)) && norm(p.title + p.summary + p.country + (p.area ?? "")).includes(norm(query)));
  if (sort !== "추천순") list.sort((a,b) => !a.priceFrom ? (b.priceFrom ? 1 : 0) : !b.priceFrom ? -1 : (sort === "낮은 가격순" ? 1 : -1) * (a.priceFrom - b.priceFrom));
  const reset = () => { setCountry(fixedCountry ?? "전체"); setArea("전체"); setDeparture("전체"); setTheme("전체"); setQuery(""); setSort("추천순"); };
  return <>
    <div className={styles.filters} role="search" aria-label="골프상품 검색">
      <div className={styles.search}>
        <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input id="catalog-search" type="search" value={query} onChange={e => setQuery(e.target.value)}
          aria-label="여행지, 골프장, 호텔 검색" placeholder="여행지, 골프장, 호텔 검색" />
        <Link href="/saved/" aria-label="저장한 상품 보기">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 3h14v18l-7-5-7 5Z"/></svg>
          저장한 상품
        </Link>
      </div>
      <div className={styles.options}>
        {!fixedCountry && <label>국가<select value={country} onChange={e => { setCountry(e.target.value); setArea("전체"); }}>
          {countries.map(c => <option key={c}>{c}</option>)}
        </select></label>}
        <label>지역<select value={area} onChange={e => setArea(e.target.value)}>
          <option>전체</option>{areas.map(a => <option key={a}>{a}</option>)}
        </select></label>
        <label>출발지<select value={departure} onChange={e => setDeparture(e.target.value)}>
          <option>전체</option>{departures.map(d => <option key={d}>{d}</option>)}
        </select></label>
        <label>여행 종류<select value={theme} onChange={e => setTheme(e.target.value)}>
          <option>전체</option><option>골프투어</option><option>파크골프</option>
        </select></label>
      </div>
    </div>
    <div className={styles.count}>
      <p role="status">상품 <b>{list.length}</b>개</p>
      <button type="button" onClick={reset} aria-label="검색 조건 초기화">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg>초기화
      </button>
      <select aria-label="정렬" value={sort} onChange={e => setSort(e.target.value)}>
        <option>추천순</option><option>낮은 가격순</option><option>높은 가격순</option>
      </select>
    </div>
    <p className="mb-5 text-sm text-mute">
      {!fixedCountry || fixedCountry === "일본" ? "사가현 벚꽃 3색 골프투어에는 왕복 항공권이 포함됩니다. 그 외 상품은 항공권이 별도입니다." : "항공권은 별도입니다. 상품별 포함 내역을 확인해 주세요."}
    </p>
    {list.length ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">{list.map(p => <ProductCard key={p.slug} product={p} />)}</div> : <div className="rounded-2xl bg-white border border-line p-8 text-center"><h2 className="font-bold text-xl">조건에 맞는 상품이 없습니다</h2><p className="text-mute mt-2">골프장 이름의 일부만 입력하거나 지역을 ‘전체’로 바꿔 보세요.</p><div className="mt-4 flex flex-wrap justify-center gap-3"><button className="btn btn-light" onClick={reset}>전체 상품 다시 보기</button><Link className="btn btn-royal" href={`/overseas/?${new URLSearchParams({ country: country === "전체" ? "추천 받고 싶어요" : country, flexible: "1" }).toString()}#quote`}>맞춤 견적 요청하기</Link></div></div>}
  </>;
}
