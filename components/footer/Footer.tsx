import Link from "next/link";
import Image from "next/image";
import styles from "./footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footerContainer}>
      <div className={styles.footerGrid}>
        {/* Column 1: Brand & Logo */}
        <div className={styles.brandCol}>
          <Link href="/" className={styles.logoBox}>
            <Image
              src="/header/Srijan_Logo.jpg"
              alt="Srijan Eye & Mother Care Logo"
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
            <a href="#" className={styles.socialCircle} aria-label="Facebook">
              <Image
                src="/header/facebook.png"
                alt="Facebook"
                width={20}
                height={20}
                style={{ objectFit: "contain" }}
              />
            </a>
            <a href="#" className={styles.socialCircle} aria-label="Instagram">
              <Image
                src="/header/instagram.jpg"
                alt="Instagram"
                width={20}
                height={20}
                style={{ borderRadius: "50%", objectFit: "cover" }}
              />
            </a>
            <a href="#" className={styles.socialCircle} aria-label="YouTube">
              <Image
                src="/header/youtube.png"
                alt="YouTube"
                width={20}
                height={20}
                style={{ objectFit: "contain" }}
              />
            </a>
            <a href="#" className={styles.socialCircle} aria-label="Location Map">
              <Image
                src="/header/google.png"
                alt="Location"
                width={20}
                height={20}
                style={{ borderRadius: "50%", objectFit: "contain" }}
              />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className={styles.colTitle}>Quick Links</h3>
          <ul className={styles.linkList}>
            <li className={styles.linkItem}>
              <Link href="/#about">
                <span className={styles.arrowIcon}>▸</span> About Us
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/#doctors">
                <span className={styles.arrowIcon}>▸</span> Doctors
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/gallery">
                <span className={styles.arrowIcon}>▸</span> Gallery
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/blog">
                <span className={styles.arrowIcon}>▸</span> Blogs
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/careers">
                <span className={styles.arrowIcon}>▸</span> Careers
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/contact">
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
              <Link href="/departments">
                <span className={styles.arrowIcon}>▸</span> Mother Care Services
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/departments">
                <span className={styles.arrowIcon}>▸</span> Eye Care Services
              </Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/departments">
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
                <strong>S2M Hospital / Srijan Care</strong>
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
          © 2026 Srijan Eye & Mother Care. All Rights Reserved.
        </p>
        <div className={styles.poweredByBlock}>
          <span className={styles.poweredByText}>Powered By</span>
          <Image
            src="/header/Whitecoats-Logo-2-1.png"
            alt="WhiteCoats"
            width={200}
            height={55}
            className={styles.whitecoatsLogoImg}
          />
        </div>
      </div>
    </footer>
  );
}
