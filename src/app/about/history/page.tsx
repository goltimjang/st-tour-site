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
      <div className={styles.wrap}><h2>포스터로 보는 대회와 행사</h2></div>
      <PosterShelf onDark />
    </section>
    <section id="event-photos" className={styles.photos}>
      <div className={styles.wrap}>
        <h2>대회 현장과 시상식</h2>
        <p>사진을 누르면 새 창에서 크게 볼 수 있습니다.</p>
      </div>
      <EventGallery />
    </section>
  </AboutSection>;
}
