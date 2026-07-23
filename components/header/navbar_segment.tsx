"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import styles from "./header.module.css";

export default function NavbarSegment() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", href: "/", hasDropdown: false },
    { name: "About Us", href: "/about", hasDropdown: false },
    { name: "Departments", href: "/departments", hasDropdown: false },
    { name: "Doctors", href: "/#doctors", hasDropdown: false },
    { name: "Gallery", href: "/gallery", hasDropdown: false },
    { name: "Blog", href: "/blog", hasDropdown: false },
    { name: "Careers", href: "/careers", hasDropdown: false },
    { name: "Contact Us", href: "/contact", hasDropdown: false },
  ];

  // Close mobile menu on route change
  useEffect(() => {
    if (isMobileMenuOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsMobileMenuOpen(false);
    }
  }, [pathname, isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  return (
    <nav className={styles.navbar}>
      {/* Brand Logo */}
      <Link href="/" className={styles.logoContainer} onClick={() => setIsMobileMenuOpen(false)}>
        <Image
          src="/header/s2m_logo.png"
          alt="S2M Hospital Logo"
          width={2900}
          height={290}
          className={styles.logoImage}
          priority
        />
      </Link>

      {/* Desktop Navigation Links */}
      <ul className={styles.navLinks}>
        {menuItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : item.href.includes("#")
              ? false
              : pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <li key={item.name}>
              <Link
                href={item.href}
                prefetch={false}
                className={`${styles.navLink} ${isActive ? styles.activeLink : ""}`}
              >
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Action Button & Hamburger Toggle */}
      <div className={styles.navCta}>
        <button className={styles.appointmentBtn} aria-label="Book Appointment">
          <span>Book</span>
          <span>Appointment</span>
        </button>

        <button
          className={styles.hamburgerBtn}
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className={styles.mobileDrawer}>
          <ul className={styles.mobileNavLinks}>
            {menuItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href.includes("#")
                  ? false
                  : pathname === item.href || pathname.startsWith(item.href + "/");

              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    prefetch={false}
                    className={`${styles.mobileNavLink} ${isActive ? styles.mobileActiveLink : ""}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
}
