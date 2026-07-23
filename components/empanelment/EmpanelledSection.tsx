"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import axios from "axios";
import initialEmpanelled from "@/public/content/empanelled.json";
import styles from "./empanelled.module.css";

interface EmpanelledPartner {
  id: string;
  name: string;
  image: string;
  status?: boolean;
  sequence?: number;
}

export default function EmpanelledSection() {
  const [empanelledData, setEmpanelledData] = useState<EmpanelledPartner[]>(initialEmpanelled);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    axios
      .get<EmpanelledPartner[]>("/content/empanelled.json")
      .then((res) => {
        if (res.data && Array.isArray(res.data)) {
          setEmpanelledData(res.data);
        }
      })
      .catch((err) => console.error("Error fetching empanelled data via axios:", err));
  }, []);

  const processedEmpanelled = empanelledData
    .filter((item) => item.status !== false)
    .sort((a, b) => (Number(a.sequence ?? 0) - Number(b.sequence ?? 0)));

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -260, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 260, behavior: "smooth" });
    }
  };

  return (
    <section className={styles.empanelledSection}>
      <h2 className={styles.mainTitle}>We are Empanelled with</h2>

      <div className={styles.logosCarouselWrapper}>
        {/* Left Arrow Navigation Button */}
        <button
          className={`${styles.navBtn} ${styles.prevBtn}`}
          onClick={scrollLeft}
          aria-label="Previous empanelled partners"
        >
          ❮
        </button>

        {/* Scrollable Container */}
        <div className={styles.logosRow} ref={scrollRef}>
          {processedEmpanelled.map((partner) => (
            <div key={partner.id} className={styles.logoItem}>
              <Image
                src={partner.image}
                alt={partner.name}
                width={180}
                height={70}
                className={styles.partnerImg}
              />
            </div>
          ))}
        </div>

        {/* Right Arrow Navigation Button */}
        <button
          className={`${styles.navBtn} ${styles.nextBtn}`}
          onClick={scrollRight}
          aria-label="Next empanelled partners"
        >
          ❯
        </button>
      </div>

      {/* <div className={styles.dotsRow}>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={`${styles.dot} ${styles.activeDot}`}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
      </div> */}
    </section>
  );
}
