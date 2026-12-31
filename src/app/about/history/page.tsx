import History from "../History";
import PosterShelf from "@/components/PosterShelf";
import EventGallery from "@/components/EventGallery";
import AboutSection, { sectionMetadata } from "../AboutSection";
import styles from "../about.module.css";

export const metadata = sectionMetadata("history");

export default function HistoryPage() {
  return <AboutSection section="history">
    <History />
    <section id="posters" className={styles.posters}>
      <div className={styles.wrap}><h2>골프대회와 시즌 행사</h2></div>
      <PosterShelf onDark />
    </section>
    <section id="event-photos" className={styles.photos}>
      <div className={styles.wrap}>
        <h2>함께한 라운드의 기록</h2>
        <p>행사 사진을 누르면 큰 화면으로 보실 수 있습니다.</p>
      </div>
      <EventGallery />
    </section>
  </AboutSection>;
}
