import Image from "next/image";
import Link from "next/link";
import AboutTypingSegment from "./about_typing_segment";
import styles from "./about.module.css";

export default function AboutSection() {
  return (
    <section className={styles.aboutSection} id="about">
      {/* Top Wave SVG Divider */}
      <div className={styles.waveTop}>
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0C240 80 480 120 720 75C960 30 1200 80 1440 30V0H0Z"
            fill="#ffffff"
          />
          <path
            d="M0 15C360 95 720 40 1080 85C1260 105 1380 75 1440 60V0H0Z"
            fill="#ffffff"
            fillOpacity="0.4"
          />
        </svg>
      </div>

      <div className={styles.aboutGrid}>
        {/* Left Side Hospital Building Image */}
        <div className={styles.imageWrapper}>
          <Image
            // src="/about/hospital.png"
            src="/about/hospital.JPG"
            alt="S2M Hospital Building"
            width={420}
            height={490}
            className={styles.buildingImg}
            priority
          />
        </div>

        {/* Right Side Content */}
        <div className={styles.aboutTextContent}>
          <h2 className={styles.aboutTitle}>
            <span className={styles.highlightText}>S2M</span>
            <AboutTypingSegment />
          </h2>

          <p className={styles.aboutParagraph}>
            <strong>S2M Hospital</strong> is committed to delivering <strong>compassionate, high-quality healthcare</strong> with modern infrastructure and a patient-first approach. Located on <strong>Ayodhya–Gonda Road</strong>, we are trusted by hundreds of families for reliable and affordable medical care.
          </p>

          <Link href="/about" prefetch={false} className={styles.knowMoreBtn}>
            <span>Read More</span> ➔
          </Link>
        </div>
      </div>
    </section>
  );
}
