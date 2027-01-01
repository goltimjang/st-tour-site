"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import FooterBookingLink from "./FooterBookingLink";
import STCoast from "./STCoast";
import styles from "./FooterInvitation.module.css";

export default function FooterInvitation() {
  const pathname = usePathname();
  if (pathname === "/about/" || pathname === "/about") {
    return <section className={styles.invitation} aria-labelledby="footer-invitation-title">
      <STCoast decorative />
      <div className={styles.content}>
        <Image src="/brand/st.svg" width={145} height={108} alt="ST" />
        <h2 id="footer-invitation-title">다음 라운드의 설렘, <span>에스티골프투어와 함께.</span></h2>
        <div className={styles.actions}>
          <Link href="/#quick-quote">무료 견적받기 <span aria-hidden="true">↗</span></Link>
          <Link href="/products/">골프여행 상품 둘러보기 <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>;
  }

  return <section className="footer-invitation" aria-labelledby="footer-invitation-title">
    <picture className="footer-landscape" aria-hidden="true">
      <source media="(max-width: 639px)" srcSet="/images/brand/footer-golf-20261002-960.webp" />
      <Image src="/images/brand/footer-golf-20261002.webp" alt="" fill sizes="100vw" className="object-cover" />
    </picture>
    <div className="footer-shade" />
    <div className="footer-invitation-content mx-auto max-w-6xl px-5">
      <h2 id="footer-invitation-title" className="headline">다음 라운드의 설렘,<br />에스티골프투어와 함께.</h2>
      <p>가고 싶은 나라와 골프장,<br className="sm:hidden" /> 나에게 맞는 일정으로 준비하세요.</p>
      <div className="footer-actions">
        <FooterBookingLink />
        <Link href="/products/" className="footer-browse">골프여행 상품 둘러보기 <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  </section>;
}
