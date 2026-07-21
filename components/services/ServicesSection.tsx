"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import axios from "axios";
import initialServices from "@/public/data/services.json";
import styles from "./services.module.css";

interface Service {
  id: string;
  title: string;
  desc: string;
  image: string;
}

export default function ServicesSection() {
  const [servicesData, setServicesData] = useState<Service[]>(initialServices);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    axios
      .get<Service[]>("/data/services.json")
      .then((res) => {
        if (res.data && Array.isArray(res.data)) {
          setServicesData(res.data);
        }
      })
      .catch((err) => console.error("Error fetching services data via axios:", err));
  }, []);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -340, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 340, behavior: "smooth" });
    }
  };

  return (
    <section className={styles.servicesSection} id="services">
      <div className={styles.sectionHeader}>
        <h2 className={styles.mainTitle}>
          Our <span className={styles.highlightText}>Services</span>
        </h2>
        <p className={styles.subTitle}>
          Comprehensive multi-specialty healthcare services provided with advanced technology and compassionate care.
        </p>
      </div>

      <div className={styles.carouselWrapper}>
        {/* Left Arrow Sidebar Button */}
        <button
          className={`${styles.navBtn} ${styles.prevBtn}`}
          onClick={scrollLeft}
          aria-label="Previous services"
        >
          ❮
        </button>

        {/* Scrollable Services Container */}
        <div className={styles.servicesScrollContainer} ref={scrollContainerRef}>
          {servicesData.map((srv) => (
            <div key={srv.id} className={styles.serviceCard}>
              <div className={styles.imageWrapper}>
                <Image
                  src={srv.image}
                  alt={srv.title}
                  fill
                  sizes="(max-width: 768px) 280px, 340px"
                  className={styles.cardImg}
                />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{srv.title}</h3>
                <p className={styles.cardDesc}>{srv.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow Sidebar Button */}
        <button
          className={`${styles.navBtn} ${styles.nextBtn}`}
          onClick={scrollRight}
          aria-label="Next services"
        >
          ❯
        </button>
      </div>
    </section>
  );
}
