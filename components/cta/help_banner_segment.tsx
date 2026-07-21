import styles from "./cta.module.css";

export default function HelpBannerSegment() {
  return (
    <section className={styles.helpBanner}>
      <div className={styles.helpContent}>
        <h2 className={styles.helpTitle}>Need More Help or Information?</h2>
        <p className={styles.helpSubtitle}>
          Contact us today and let our dedicated team assist you with all your
          healthcare needs.
        </p>
        <button className={styles.appointmentBtn}>Book Appointment</button>
      </div>
    </section>
  );
}
