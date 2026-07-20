import styles from "./about.module.css";

export default function MissionVisionSection() {
  const items = [
    {
      title: "Vision",
      desc: "To become a trusted healthcare leader known for quality, innovation, and patient satisfaction.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          width="34"
          height="34"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
    },
    {
      title: "Mission",
      desc: "To provide accessible, affordable, and high-quality healthcare with compassion and excellence.",
      icon: (
        <svg
          viewBox="0 0 24 24"
          width="34"
          height="34"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4.8 2.3A.3.3 0 0 0 4.5 2h-1a.3.3 0 0 0-.3.3v4.4A3.3 3.3 0 0 0 6.5 10a3.3 3.3 0 0 0 3.3-3.3V2.3a.3.3 0 0 0-.3-.3h-1a.3.3 0 0 0-.3.3v4.4a1.3 1.3 0 0 1-2.6 0V2.3z" />
          <path d="M6.5 10v4a5 5 0 0 0 10 0v-4" />
          <circle cx="16.5" cy="14" r="2.5" />
        </svg>
      ),
    },
    {
      title: "Values",
      desc: "Integrity, compassion, excellence, teamwork, accessibility, patient is our first priority",
      icon: (
        <svg
          viewBox="0 0 24 24"
          width="34"
          height="34"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ),
    },
  ];

  return (
    <section className={styles.mvSection}>
      <div className={styles.mvGrid}>
        {items.map((item, idx) => (
          <div key={idx} className={styles.mvCard}>
            <div className={styles.mvIconWrapper}>{item.icon}</div>
            <h3 className={styles.mvTitle}>{item.title}</h3>
            <p className={styles.mvDesc}>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
