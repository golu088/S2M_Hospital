import Image from "next/image";
import Link from "next/link";
import styles from "./gallery.module.css";
import galleryData from "@/data/gallery.json";

export default function GallerySection() {
  return (
    <div className={styles.galleryContainer}>
      {/* Hero Banner */}
      <div className={styles.heroBanner}>
        <h1 className={styles.heroTitle}>Gallery</h1>
        <div className={styles.breadcrumb}>
          <Link href="/">⌂ Home</Link>
          <span className={styles.crumbSep}>❯</span>
          <span>Gallery</span>
        </div>
      </div>

      {/* Main Gallery Grid */}
      <div className={styles.mainWrapper}>
        <div className={styles.galleryGrid}>
          {galleryData.map((item) => (
            <div key={item.id} className={styles.galleryCard}>
              <div className={styles.imageWrapper}>
                <Image
                  src={item.image}
                  alt={item.title}
                  width={400}
                  height={260}
                  className={styles.cardImg}
                />
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
