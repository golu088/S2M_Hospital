"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./home.module.css";

export default function HeroSection() {
  const slides = [
    {
      image: "/home/gyn-banner.jpg",
      title: "Safe Pregnancy Services",
      subtitle:
        "Expert care throughout prenatal, delivery, and postnatal stages safely.",
      buttonText: "Book Appointment",
    },
    {
      image: "/home/Retina-1.jpg",
      title: "Advanced Eye & Retina Care",
      subtitle:
        "Expert diagnosis and surgical treatment for retina, cataract, and glaucoma.",
      buttonText: "Book Appointment",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const features = [
    {
      icon: "/home/prenatal-care (1).png",
      line1: "Specialized Maternal",
      line2: "Care",
    },
    {
      icon: "/home/advanced.png",
      line1: "Advanced Eye",
      line2: "Treatments",
    },
    {
      icon: "/home/mother-3.png",
      line1: "High-Risk Pregnancy",
      line2: "Expertise",
    },
    {
      icon: "/home/patient-care.png",
      line1: "Experienced Medical",
      line2: "Team",
    },
  ];

  const activeSlide = slides[currentSlide];

  return (
    <section
      className={styles.heroContainer}
      style={{ backgroundImage: `url('${activeSlide.image}')` }}
    >
      <div className={styles.heroOverlay}></div>

      {/* Slider Left Arrow */}
      <button
        className={styles.arrowLeft}
        onClick={prevSlide}
        aria-label="Previous Slide"
      >
        ❮
      </button>

      {/* Hero Content */}
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>{activeSlide.title}</h1>
        <p className={styles.heroSubtitle}>{activeSlide.subtitle}</p>
        <button className={styles.heroBtn}>{activeSlide.buttonText}</button>
      </div>

      {/* Slider Right Arrow */}
      <button
        className={styles.arrowRight}
        onClick={nextSlide}
        aria-label="Next Slide"
      >
        ❯
      </button>

      {/* Feature Cards Bottom Strip Matching Screenshot */}
      <div className={styles.featureStrip}>
        {features.map((feat, idx) => (
          <div key={idx} className={styles.featureCard}>
            <div className={styles.cardIcon}>
              <Image
                src={feat.icon}
                alt={`${feat.line1} ${feat.line2}`}
                width={52}
                height={52}
                style={{ objectFit: "contain" }}
              />
            </div>
            <div className={styles.cardTitleWrapper}>
              <span className={styles.cardTitleLine1}>{feat.line1}</span>
              <span className={styles.cardTitleLine2}>{feat.line2}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
