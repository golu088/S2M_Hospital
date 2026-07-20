import Image from "next/image";
import Link from "next/link";
import styles from "./blog.module.css";
import blogsData from "@/data/blogs.json";

export default function BlogSection() {
  return (
    <div className={styles.blogContainer}>
      {/* Hero Banner */}
      <div className={styles.heroBanner}>
        <h1 className={styles.heroTitle}>Health Blogs</h1>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span className={styles.crumbSep}>❯</span>
          <span>Blog</span>
        </div>
      </div>

      {/* Main Blog Grid */}
      <div className={styles.mainWrapper}>
        <div className={styles.blogGrid}>
          {blogsData.map((b) => (
            <div key={b.id} className={styles.blogCard}>
              <div className={styles.imageWrapper}>
                <Image
                  src={b.image}
                  alt={b.title}
                  width={400}
                  height={220}
                  className={styles.cardImg}
                />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{b.title}</h3>
                <p className={styles.cardDesc}>{b.desc}</p>
                <span className={styles.readMoreLink}>Read Article →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
