"use client";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/data/site";
import { useSavedProducts } from "@/lib/saved-products";

export default function ProductActions({ slug, title, showSavedLink = true }: { slug: string; title: string; showSavedLink?: boolean }) {
  const { ids, ready, toggle, error } = useSavedProducts();
  const [message, setMessage] = useState("");
  const [fallback, setFallback] = useState(false);
  const url = `${site.domain}/products/${slug}/`;
  async function copy() {
    try { await navigator.clipboard.writeText(url); setMessage("상품 링크를 복사했습니다."); setFallback(false); }
    catch { setFallback(true); setMessage("아래 링크를 선택해 복사해 주세요."); }
  }
  async function share() {
    if (!navigator.share) { await copy(); return; }
    try { await navigator.share({ title, url }); }
    catch (e) { if (!(e instanceof DOMException && e.name === "AbortError")) await copy(); }
  }
  return <div className="mt-5 border-t border-line pt-4">
    <div className="grid grid-cols-[1fr_1fr_1.2fr] gap-1.5 sm:gap-2">
      <button type="button" className="choice !min-h-11 !px-0 !text-[clamp(13px,3.7vw,15px)]" disabled={!ready} aria-pressed={ids.includes(slug)} onClick={() => toggle(slug)}>{ids.includes(slug) ? "저장됨 · 해제" : "상품 저장"}</button>
      <button type="button" className="choice !min-h-11 !px-0 !text-[clamp(13px,3.7vw,15px)]" onClick={copy}>링크 복사</button>
      <button type="button" className="choice !min-h-11 !px-0 !text-[clamp(13px,3.7vw,15px)]" onClick={share}>동행자와 공유</button>
    </div>
    <p role="status" className="text-sm text-mute mt-2">{error || message}</p>
    {fallback && <input aria-label="공유할 상품 링크" className="field mt-2" value={url} readOnly onFocus={(e) => e.target.select()} />}
    {showSavedLink && <Link href="/saved/" className="inline-block py-2 text-sm text-royaldark underline">저장한 상품 보기</Link>}
    <p className="text-sm text-mute">저장한 상품은 이 브라우저에서만 볼 수 있습니다. 예약은 별도로 진행해 주세요.</p>
  </div>;
}
