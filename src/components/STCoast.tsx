import styles from "./STCoast.module.css";

export default function STCoast({ decorative = false }: { decorative?: boolean }) {
  return <picture className={styles.coast}>
    <source media="(max-width: 699px)" srcSet="/brand/st-links-mobile.webp" width="1254" height="1254" />
    <img src="/brand/st-links-desktop.webp" alt={decorative ? "" : "푸른 바다가 내려다보이는 해안 골프장과 흰색 ST 로고가 새겨진 빨간 깃발을 담은 연출 이미지"}
      width="1942" height="809" fetchPriority={decorative ? "auto" : "high"} loading={decorative ? "lazy" : "eager"} />
  </picture>;
}
