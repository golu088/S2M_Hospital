import Image from "next/image";
import styles from "./doctors.module.css";
import doctorsData from "@/data/doctors.json";

export default function DoctorsSection() {
  return (
    <section className={styles.doctorsSection} id="doctors">
      <div className={styles.sectionHeader}>
        <h2 className={styles.mainTitle}>
          Srijan Eye & Mother Care{" "}
          <span className={styles.highlightText}>Doctors</span>
        </h2>
      </div>

      <div className={styles.doctorsGrid}>
        {doctorsData.map((doc) => (
          <div key={doc.id} className={styles.doctorCard}>
            <div className={styles.imageWrapper}>
              <Image
                src={doc.image}
                alt={doc.name}
                width={380}
                height={280}
                className={styles.doctorImg}
              />
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.doctorName}>{doc.name}</h3>
              <p className={styles.specialty}>{doc.specialty}</p>
              <p className={styles.qualification}>{doc.qualification}</p>
              {doc.designation && (
                <p className={styles.designation}>{doc.designation}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      <div className={styles.paginationDots}>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={`${styles.dot} ${styles.activeDot}`}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
      </div>
    </section>
  );
}
