import Image from "next/image";
import Link from "next/link";
import styles from "./departments.module.css";
import departmentsData from "@/data/departments.json";

export default function DepartmentsSection() {
  return (
    <div className={styles.departmentsContainer}>
      {/* Hero Banner */}
      <div className={styles.heroBanner}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Our Departments</h1>
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>→</span>
            <span>Our Departments</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className={styles.mainWrapper}>
        <div className={styles.departmentsGrid}>
          {departmentsData.map((dept) => (
            <div key={dept.id} className={styles.departmentCard}>
              <div className={styles.imageWrapper}>
                <Image
                  src={dept.image}
                  alt={dept.title}
                  width={400}
                  height={200}
                  className={styles.cardImg}
                />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardHeaderRow}>
                  {/* <span className={styles.deptIcon}>{dept.icon}</span> */}
                  <h3 className={styles.cardTitle}>{dept.title}</h3>
                </div>
                <p className={styles.cardDesc}>{dept.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
