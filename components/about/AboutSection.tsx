import Image from "next/image";
import Link from "next/link";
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
            src="/about/hospital.png"
            alt="S2M Hospital Building"
            width={420}
            height={490}
            className={styles.buildingImg}
            priority
          />
        </div>

        {/* Right Side Content with exact S2M text */}
        <div className={styles.aboutTextContent}>
          <h2 className={styles.aboutTitle}>
            S2M <span className={styles.highlightText}>Hospital</span>
          </h2>

          <p className={styles.aboutParagraph}>
            <strong>S2M Hospital</strong> is a trusted healthcare institution
            dedicated to providing <strong>high-quality, affordable, and patient-centered medical services</strong>. Strategically located on <strong>Ayodhya–Gonda Road</strong>, the hospital has earned a strong reputation for delivering reliable and compassionate care.
          </p>

          <p className={styles.aboutParagraph}>
            With modern infrastructure and advanced medical facilities, S2M Hospital offers a wide range of healthcare services, including <strong>general medicine, emergency care, diagnostics, and comprehensive patient management</strong>. Our focus is on accurate diagnosis, effective treatment, and complete patient satisfaction.
          </p>

          <p className={styles.aboutParagraph}>
            Our team consists of <strong>experienced doctors, skilled nursing staff, and trained professionals</strong> who work together to ensure seamless and personalized care. We place strong emphasis on safety, hygiene, staff training, and continuous improvement in healthcare delivery.
          </p>

          <p className={styles.aboutParagraph}>
            Over time, S2M Hospital has successfully served a growing number of patients, reflecting our commitment, hard work, and dedication to excellence.
          </p>

          <div className={styles.quoteHighlight}>
            “We believe that healthcare is not just about treatment—it is about trust, compassion, and improving lives.”
          </div>

          <Link href="/about" className={styles.knowMoreBtn}>
            <span>🕮</span> Know More
          </Link>
        </div>
      </div>
    </section>
  );
}
