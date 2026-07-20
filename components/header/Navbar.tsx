"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./header.module.css";

export default function Navbar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Home", href: "/", hasDropdown: false },
    { name: "About Us", href: "/#about", hasDropdown: false },
    { name: "Departments", href: "/departments", hasDropdown: true },
    { name: "Doctors", href: "/#doctors", hasDropdown: false },
    { name: "Gallery", href: "/gallery", hasDropdown: false },
    { name: "Blog", href: "/blog", hasDropdown: false },
    { name: "Careers", href: "/careers", hasDropdown: false },
    { name: "Contact Us", href: "/contact", hasDropdown: false },
  ];

  return (
    <nav className={styles.navbar}>
      {/* Brand Logo */}
      <Link href="/" className={styles.logoContainer}>
        <Image
          src="/header/Srijan_Logo.jpg"
          alt="Srijan Eye & Mother Care Logo"
          width={160}
          height={60}
          className={styles.logoImage}
          priority
        />
      </Link>

      {/* Navigation Links */}
      <ul className={styles.navLinks}>
        {menuItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <li key={item.name}>
              <Link
                href={item.href}
                className={`${styles.navLink} ${isActive ? styles.activeLink : ""}`}
              >
                {item.name}
                {item.hasDropdown && (
                  <svg
                    className={styles.dropdownIcon}
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                )}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Action Button */}
      <div className={styles.navCta}>
        <button className={styles.appointmentBtn}>
          <span>Book</span>
          <span>Appointment</span>
        </button>
      </div>
    </nav>
  );
}
