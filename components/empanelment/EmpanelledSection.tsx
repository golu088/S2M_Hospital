import Image from "next/image";
import styles from "./empanelled.module.css";
import empanelledData from "@/data/empanelled.json";

export default function EmpanelledSection() {
  return (
    <section className={styles.empanelledSection}>
      <h2 className={styles.mainTitle}>We are Empanelled with</h2>

      <div className={styles.logosRow}>
        {empanelledData.map((partner) => (
          <div key={partner.id} className={styles.logoItem}>
            <Image
              src={partner.image}
              alt={partner.name}
              width={180}
              height={70}
              className={styles.partnerImg}
            />
          </div>
        ))}
      </div>

      <div className={styles.dotsRow}>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={`${styles.dot} ${styles.activeDot}`}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
      </div>
    </section>
  );
}
