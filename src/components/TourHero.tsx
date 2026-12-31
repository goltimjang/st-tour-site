import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./Tour.module.css";

type Props = { title: string; image: string; alt: string; children: ReactNode; back?: ReactNode };

export default function TourHero({ title, image, alt, children, back }: Props) {
  return <section className={styles.hero}>
    <Image src={image} alt={alt} fill priority sizes="(max-width: 699px) 100vw, 70vw" />
    <div className={styles.wrap}>
      {back}
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  </section>;
}
