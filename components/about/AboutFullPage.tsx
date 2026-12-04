import Image from "next/image";
import AboutTypingSegment from "./about_typing_segment";
import MissionVisionSegment from "./mission_vision_segment";
import styles from "./about.module.css";

export default function AboutFullPage() {
  return (
    <div className={styles.aboutContainer}>
      {/* Main About Details Section */}
      <section className={styles.aboutSection} style={{ marginTop: 0, paddingTop: "40px" }}>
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
              <strong>S2M Hospital</strong> is a trusted healthcare institution dedicated to providing <strong>high-quality, affordable, and patient-centered medical services</strong>. Strategically located on <strong>Ayodhya–Gonda Road</strong>, the hospital has earned a strong reputation for delivering reliable and compassionate care.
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
          </div>
        </div>
      </section>

      {/* Mission Vision & Values Section Segment */}
      <MissionVisionSegment />
    </div>
  );
}
