import Image from "next/image";
import styles from "./services.module.css";
import servicesData from "@/data/services.json";

export default function ServicesSection() {
  return (
    <section className={styles.servicesSection} id="services">
      <div className={styles.sectionHeader}>
        <h2 className={styles.mainTitle}>
          Srijan Eye & Mother Care{" "}
          <span className={styles.highlightText}>Services</span>
        </h2>
      </div>

      <div className={styles.servicesGrid}>
        {servicesData.map((srv) => (
          <div key={srv.id} className={styles.serviceCard}>
            <div className={styles.imageWrapper}>
              <Image
                src={srv.image}
                alt={srv.title}
                width={400}
                height={220}
                className={styles.cardImg}
              />
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{srv.title}</h3>
              <p className={styles.cardDesc}>{srv.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
