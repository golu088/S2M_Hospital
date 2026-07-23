"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import axios from "axios";
import initialDoctors from "@/public/content/doctors.json";
import styles from "./doctors.module.css";

interface Doctor {
  id: string;
  name: string;
  specialty?: string;
  qualification?: string;
  designation?: string;
  details?: string[];
  image: string;
  status?: boolean;
  sequence?: number;
}

export default function DoctorsSection() {
  const [doctorsData, setDoctorsData] = useState<Doctor[]>(initialDoctors);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    axios
      .get<Doctor[]>("/content/doctors.json")
      .then((res) => {
        if (res.data && Array.isArray(res.data)) {
          setDoctorsData(res.data);
        }
      })
      .catch((err) => console.error("Error fetching doctors data via axios:", err));
  }, []);

  const processedDoctors = doctorsData
    .filter((item) => item.status !== false)
    .sort((a, b) => (Number(a.sequence ?? 0) - Number(b.sequence ?? 0)));

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -340, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 340, behavior: "smooth" });
    }
  };

  return (
    <section className={styles.doctorsSection} id="doctors">
      <div className={styles.sectionHeader}>
        <h2 className={styles.mainTitle}>
          S2M Hospital{" "}
          <span className={styles.highlightText}>Doctors</span>
        </h2>
      </div>

      <div className={styles.carouselWrapper}>
        {/* Left Navigation Arrow */}
        <button
          className={`${styles.navBtn} ${styles.prevBtn}`}
          onClick={scrollLeft}
          aria-label="Previous Doctors"
        >
          ❮
        </button>

        {/* Scrollable Cards Container */}
        <div className={styles.doctorsRow} ref={scrollRef}>
          {processedDoctors.map((doc) => (
            <div key={doc.id} className={styles.doctorCard}>
              <div className={styles.imageWrapper}>
                <Image
                  src={doc.image}
                  alt={doc.name}
                  width={380}
                  height={280}
                  className={styles.doctorImg}
                />
              </div>
              <div className={styles.nameBanner}>
                <h3 className={styles.doctorName}>{doc.name}</h3>
              </div>
              <div className={styles.cardBody}>
                {doc.details && doc.details.length > 0 ? (
                  <ul className={styles.detailsList}>
                    {doc.details.map((item, idx) => (
                      <li key={idx} className={styles.detailItem}>
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <>
                    {doc.specialty && <p className={styles.specialty}>{doc.specialty}</p>}
                    {doc.qualification && <p className={styles.qualification}>{doc.qualification}</p>}
                    {doc.designation && <p className={styles.designation}>{doc.designation}</p>}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Right Navigation Arrow */}
        <button
          className={`${styles.navBtn} ${styles.nextBtn}`}
          onClick={scrollRight}
          aria-label="Next Doctors"
        >
          ❯
        </button>
      </div>

      {/* Pagination Dots */}
      {/* <div className={styles.paginationDots}>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
        <span className={`${styles.dot} ${styles.activeDot}`}></span>
        <span className={styles.dot}></span>
        <span className={styles.dot}></span>
      </div> */}
    </section>
  );
}
