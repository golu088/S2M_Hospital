import Link from "next/link";
import Image from "next/image";
import initialTopbar from "@/public/data/topbar.json";
import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footerContainer}>
      <div className={styles.footerGrid}>
        {/* Column 1: Brand & Logo */}
        <div className={styles.brandCol}>
          <Link href="/" className={styles.logoBox}>
            <Image
              src="/header/s2micon.png"
              alt="S2M Hospital Logo"
              width={170}
              height={55}
              className={styles.footerLogoImg}
            />
          </Link>
          <p className={styles.brandTagline}>
            Providing advanced, compassionate eye and mother care services in
            Gorakhpur.
          </p>
          <div className={styles.socialIcons}>
            {initialTopbar.socialMedia
              ?.filter((item) => item.status !== false)
              .map((item, idx) => (
                <a
                  key={idx}
                  href={item.value || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialCircle}
                  aria-label={item.label || item.level}
                  title={item.tooltip || item.label || item.level}
                >
                  <Image
                    src={item.icon}
                    alt={item.label || item.level || "Social Icon"}
                    width={20}
                    height={20}
                    style={{ borderRadius: "50%", objectFit: "cover" }}
                  />
                </a>
              ))}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className={styles.colTitle}>Quick Links</h3>
          <ul className={styles.linkList}>
            <li className={styles.linkItem}>
              <Link href="/about" prefetch={false}>
                <span className={styles.arrowIcon}>▸</span> About Us
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/#doctors" prefetch={false}>
                <span className={styles.arrowIcon}>▸</span> Doctors
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/gallery" prefetch={false}>
                <span className={styles.arrowIcon}>▸</span> Gallery
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/blog" prefetch={false}>
                <span className={styles.arrowIcon}>▸</span> Blogs
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/careers" prefetch={false}>
                <span className={styles.arrowIcon}>▸</span> Careers
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/contact" prefetch={false}>
                <span className={styles.arrowIcon}>▸</span> Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Our Services / Departments */}
        <div>
          <h3 className={styles.colTitle}>Our Services</h3>
          <ul className={styles.linkList}>
            <li className={styles.linkItem}>
              <Link href="/departments" prefetch={false}>
                <span className={styles.arrowIcon}>▸</span> Mother Care Services
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/departments" prefetch={false}>
                <span className={styles.arrowIcon}>▸</span> Eye Care Services
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/departments" prefetch={false}>
                <span className={styles.arrowIcon}>▸</span> General Surgery
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Us */}
        <div>
          <h3 className={styles.colTitle}>Contact Us</h3>
          <div className={styles.contactList}>
            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>📍</span>
              <div>
                <strong>S2M Hospital</strong>
                <br />
                Opposite Parag Dairy, Gonda Ayodhya Road, Ummedjyot, Gonda 271123
              </div>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>📞</span>
              <div>+919214105051, +919214205051</div>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.contactIcon}>✉️</span>
              <div>info@s2mhospital.com</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className={styles.bottomStrip}>
        <p className={styles.copyrightText}>
          © 2026 S2M Hospital. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
