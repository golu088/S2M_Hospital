import styles from "./testimonials.module.css";

export default function TestimonialsSection() {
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
  ];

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
          <h3 className={styles.googleTitle}>Srijan Eye & Mother Care</h3>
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

        {/* Patient Review Cards */}
        <div className={styles.reviewsSlider}>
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
      </div>
    </section>
  );
}
