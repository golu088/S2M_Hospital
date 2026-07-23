"use client";

import { useRef } from "react";
import styles from "./testimonials.module.css";

export default function TestimonialsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const reviews = [
    {
      name: "Pramod Gupta",
      time: "10 months ago",
      rating: 5,
      comment: "Dr. Sir is the best doctor. I have got my son treated by him and the staff behavior is very polite and helpful.",
    },
    {
      name: "Sumit Gupta",
      time: "10 months ago",
      rating: 5,
      comment: "Excellent medical service and experience. Must visit for eye and maternal care treatments.",
    },
    { 
      name: "Suresh Vishwakarma",
      time: "10 months ago",
      rating: 5,
      comment: "I got my elder mother treated under Ayushman Bharat Yojana. The operation was done very well, staff and doctors here are very caring.",
    },
    {
      name: "Ramesh Sharma",
      time: "8 months ago",
      rating: 5,
      comment: "Very clean hospital environment and very professional doctors. Advanced equipment and quick patient response.",
    },
    {
      name: "Anita Verma",
      time: "6 months ago",
      rating: 5,
      comment: "Outstanding care for mothers and children. The nursing team is extremely supportive and patient-friendly.",
    },
  ];

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.headerGroup}>
        <span className={styles.testiTag}>Testimonials</span>
        <br />
        <h2 className={styles.mainTitle}>What Our Patients Say</h2>
      </div>

      <div className={styles.contentRow}>
        {/* Google Reviews Summary Card */}
        <div className={styles.googleSummaryCard}>
          <h3 className={styles.googleTitle}>S2M Hospital</h3>
          <div className={styles.ratingNumber}>4.8</div>
          <div className={styles.starsRow}>★★★★★</div>
          <p className={styles.reviewCount}>Based on 444+ Google reviews</p>
          <a
            href="https://google.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.reviewGoogleBtn}
          >
            Review us on Google
          </a>
        </div>

        {/* Patient Review Cards Carousel */}
        <div className={styles.sliderWrapper}>
          <button
            className={`${styles.navBtn} ${styles.prevBtn}`}
            onClick={scrollLeft}
            aria-label="Previous Reviews"
          >
            ❮
          </button>

          <div className={styles.reviewsSlider} ref={scrollRef}>
            {reviews.map((rev, idx) => (
              <div key={idx} className={styles.reviewCard}>
                <div className={styles.patientHeader}>
                  <div className={styles.avatarCircle}>{rev.name[0]}</div>
                  <div>
                    <div className={styles.patientName}>{rev.name}</div>
                    <div className={styles.timeAgo}>{rev.time}</div>
                  </div>
                </div>
                <div className={styles.starsRow}>{"★".repeat(rev.rating)}</div>
                <p className={styles.reviewText}>{rev.comment}</p>
              </div>
            ))}
          </div>

          <button
            className={`${styles.navBtn} ${styles.nextBtn}`}
            onClick={scrollRight}
            aria-label="Next Reviews"
          >
            ❯
          </button>
        </div>
      </div>
    </section>
  );
}
