"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { royalEvent, sagaEvent } from "@/data/tour-events";
import SiteSearch from "@/components/SiteSearch";

type NavLink = { href: string; label: string; status?: "진행중" | "종료" };
type NavItem = NavLink & { children?: NavLink[] };

const events: NavItem = { href: "/events/", label: "에스티행사", children: [sagaEvent, royalEvent] };

function NavLabel({ link }: { link: NavLink }) {
  if (!link.status) return link.label;
  return <span className="event-nav-row">
    <span>{link.label}</span>
    <span className="event-nav-status" data-active={link.status === "진행중"}>{link.status}</span>
  </span>;
}

const nav: NavItem[] = [
  { href: "/products/", label: "해외 골프상품", children: [{ href: "/products/", label: "전체 해외 상품" }, { href: "/events/", label: "에스티행사" }, { href: "/products/country/vietnam/", label: "베트남 골프상품" }, { href: "/products/country/thailand/", label: "태국 골프상품" }, { href: "/products/country/japan/", label: "일본 골프상품" }, { href: "/products/?theme=파크골프", label: "파크골프 여행" }, { href: "/saved/", label: "저장한 상품" }] },
  { href: "/overseas/", label: "맞춤 골프여행", children: [{ href: "/overseas/", label: "해외 맞춤 견적·골프장" }, { href: "/domestic/", label: "국내 맞춤 견적·골프장" }, { href: "/seasons/", label: "시즌별 여행지" }] },
  { href: "/booking/", label: "할인부킹" },
  events,
  { href: "/about/", label: "회사소개" },
];


export default function Header() {
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const submenuTriggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const pathname = usePathname();
  // Saga is both an overseas product and an ST event. Highlight one primary category.
  const inEvents = pathname === events.href || events.children?.some(c => pathname === c.href);
  const currentSection = (item: NavItem) => {
    if (pathname === item.href) return "page";
    if (inEvents) return item === events ? "location" : undefined;
    if (pathname.startsWith(item.href) || item.children?.some(c => pathname.startsWith(c.href))) return "location";
    return undefined;
  };
  const closeMenus = () => { setOpen(false); setSubmenu(null); };

  useEffect(() => { setOpen(false); setSubmenu(null); }, [pathname]);
  useEffect(() => {
    const outside = (event: PointerEvent | FocusEvent) => {
      if (!header.current?.contains(event.target as Node)) { setOpen(false); setSubmenu(null); }
    };
    const close = () => { setOpen(false); setSubmenu(null); };
    const desktop = window.matchMedia("(min-width: 1280px)");
    // WebKit can blur a menu trigger with no relatedTarget before clicking a link.
    // Close only when focus or the pointer actually moves outside the header.
    document.addEventListener("focusin", outside);
    document.addEventListener("pointerdown", outside);
    window.addEventListener("popstate", close);
    window.addEventListener("hashchange", close);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("focusin", outside);
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("popstate", close);
      window.removeEventListener("hashchange", close);
      desktop.removeEventListener("change", close);
    };
  }, []);

  // WebKit does not always focus buttons on tap, so Escape may target the body.
  useEffect(() => {
    if (!open && !submenu) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented || event.isComposing) return;
      event.preventDefault();
      if (open) mobileTrigger.current?.focus({ preventScroll: true });
      else if (submenu) submenuTriggers.current[submenu]?.focus({ preventScroll: true });
      setOpen(false);
      setSubmenu(null);
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open, submenu]);

  return (
    <header ref={header} className="sticky top-0 z-50 bg-white border-b border-line"
      onClickCapture={e => { if ((e.target as Element).closest("a")) closeMenus(); }}>
      <div className="mx-auto max-w-6xl">
        <div className="h-[68px] sm:h-20 flex items-center justify-between gap-2 px-5">
          <Link href="/" className="shrink-0" aria-label="에스티골프투어 홈">
            <Image src="/brand/tour.svg" alt="ST골프투어" width={356} height={108} priority className="h-auto w-[145px] sm:w-[174px] mb-2" />
          </Link>

          <nav className="hidden xl:flex items-center gap-6" aria-label="주 메뉴">
            {nav.map((n) =>
              n.children ? (
                <div key={n.href} className="relative"
                  onPointerEnter={e => { if (e.pointerType === "mouse") setSubmenu(n.href); }}
                  onPointerLeave={() => setSubmenu(current => current === n.href ? null : current)}
                  onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setSubmenu(current => current === n.href ? null : current); }}>
                  <div className="flex items-center">
                  <a
                    href={n.href}
                    aria-current={currentSection(n)}
                    className="flex items-center gap-1 whitespace-nowrap text-[16px] font-bold text-ink hover:text-royal transition-colors"
                  >
                    {n.label}
                  </a>
                  <button type="button" ref={el => { submenuTriggers.current[n.href] = el; }}
                    aria-label={`${n.label} 하위 메뉴`} aria-expanded={submenu === n.href} aria-controls={`nav-${n.href.split('/')[1]}`}
                    className="min-h-11 min-w-6 flex items-center justify-center rounded text-ink/75 hover:text-royal"
                    onClick={() => setSubmenu(current => current === n.href ? null : n.href)}
                    onKeyDown={e => { if (e.key === "ArrowDown") { e.preventDefault(); setSubmenu(n.href); requestAnimationFrame(() => document.getElementById(`nav-${n.href.split('/')[1]}`)?.querySelector('a')?.focus()); } }}>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                      <path d="M5 9l7 7 7-7" />
                    </svg>
                  </button>
                  </div>
                  <div id={`nav-${n.href.split('/')[1]}`} hidden={submenu !== n.href} className="absolute left-1/2 -translate-x-1/2 top-full pt-1">
                    <div className="rounded-xl bg-white border border-line shadow-[0_12px_30px_rgba(6,20,62,0.14)] py-2 min-w-[180px]">
                      {n.children.map((c) => (
                        <a
                          key={c.href}
                          href={c.href}
                          aria-current={pathname === c.href ? "page" : undefined}
                          className="block whitespace-nowrap px-4 py-2.5 text-[14.5px] font-semibold text-ink/80 hover:text-royal hover:bg-paper"
                        >
                          <NavLabel link={c} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={currentSection(n)}
                  className="aria-[current=page]:text-royal aria-[current=page]:underline aria-[current=page]:decoration-flame aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8 whitespace-nowrap text-[16px] font-bold text-ink hover:text-royal transition-colors"
                >
                  {n.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <SiteSearch onOpen={closeMenus} />
            <a
              href={site.phoneHref}
              className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-royal text-white px-4 py-2.5 text-[14.5px] font-bold hover:bg-royalhover transition-colors"
            >
              <PhoneIcon />
              {site.phone}
            </a>
            <button
              ref={mobileTrigger}
              type="button"
              className="xl:hidden p-2 -mr-2 text-navy"
              aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(!open)}
            >
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-menu" className="xl:hidden" aria-label="모바일 메뉴">
            {nav.map(n => n.children ? (
              <div key={n.href} className="mobile-links">
                {n === events ? (
                  <strong><a href={n.href} aria-current={currentSection(n)}>{n.label}<span aria-hidden="true" className="ml-2">→</span></a></strong>
                ) : <strong>{n.label}</strong>}
                {n.children.filter(c => c.href !== events.href).map(c => (
                  <a key={c.href} href={c.href} className={c.status ? "col-span-full" : undefined}
                    aria-current={pathname === c.href ? "page" : undefined}><NavLabel link={c} /></a>
                ))}
              </div>
            ) : (
              <Link key={n.href} href={n.href} aria-current={currentSection(n)}>{n.label}</Link>
            ))}
            <Link href="/faq/">자주 묻는 질문</Link>
            <div className="mobile-contact">
              <a href={site.kakaoUrl} target="_blank" rel="noopener noreferrer">카카오톡 상담 ↗</a>
              <a href={site.bandUrl} target="_blank" rel="noopener noreferrer">네이버 밴드 ↗</a>
            </div>
            <a href={site.phoneHref} className="btn btn-royal w-full">
              <PhoneIcon /> 전화 상담 {site.phone}
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
    </svg>
  );
}
