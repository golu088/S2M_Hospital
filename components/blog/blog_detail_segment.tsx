import Image from "next/image";
import Link from "next/link";
import blogsData from "@/public/data/blogs.json";
import styles from "./blog.module.css";

interface BlogDetailSegmentProps {
  id: string;
}

export default function BlogDetailSegment({ id }: BlogDetailSegmentProps) {
  const post = blogsData.find((b) => b.id === id) || blogsData[0];
  const relatedPosts = blogsData.filter((b) => b.id !== post.id).slice(0, 3);

  return (
    <main>
      <div className={styles.blogContainer}>
        {/* Hero Banner */}
        <div className={styles.heroBanner}>
          <h1 className={styles.heroTitle} style={{ fontSize: "32px", maxWidth: "900px", margin: "0 auto 14px" }}>
            {post.title}
          </h1>
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span className={styles.crumbSep}>❯</span>
            <Link href="/blog">Blog</Link>
            <span className={styles.crumbSep}>❯</span>
            <span>Article #{post.id}</span>
          </div>
        </div>

        {/* Content Wrapper */}
        <div className={styles.mainWrapper} style={{ maxWidth: "900px", paddingTop: "50px" }}>
          <article style={{ background: "#ffffff", padding: "40px", borderRadius: "16px", boxShadow: "0 10px 30px rgba(0,0,0,0.05)", border: "1px solid #e2e8f0" }}>
            <div className={styles.articleImageWrapper} style={{ height: "380px" }}>
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 900px) 100vw, 850px"
                className={styles.articleHeroImg}
                priority
              />
            </div>

            <div className={styles.articleBody}>
              <p className={styles.leadParagraph}>{post.desc}</p>

              <div className={styles.articleSection}>
                <h3>Understanding the Condition & Prevention</h3>
                <p>
                  Medical health awareness is vital for early diagnosis and effective recovery. At S2M Hospital, our expert specialists provide evidence-based care tailored to individual patient requirements.
                </p>
                <p style={{ marginTop: "12px" }}>
                  Regular health checkups and staying informed about key warning signs help maintain long-term wellness. If you or your family members experience any symptoms, consulting a certified specialist promptly is recommended.
                </p>
              </div>

              <div className={styles.ctaBox}>
                <h4>Book a Consultation at S2M Hospital</h4>
                <p>Our team of experienced doctors and specialists is here to answer your questions and provide compassionate medical care.</p>
                <div className={styles.ctaButtons}>
                  <Link href="/contact" className={styles.contactDocBtn}>
                    Schedule Appointment
                  </Link>
                  <Link href="/blog" className={styles.fullPageBtn}>
                    ← Back to All Articles
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* Related Articles Section */}
          <div style={{ marginTop: "60px" }}>
            <h3 style={{ fontSize: "22px", fontWeight: "800", color: "#0b4c7d", marginBottom: "24px" }}>
              Related Health Articles
            </h3>
            <div className={styles.blogGrid}>
              {relatedPosts.map((b) => (
                <div key={b.id} className={styles.blogCard}>
                  <div className={styles.imageWrapper}>
                    <Image
                      src={b.image}
                      alt={b.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className={styles.cardImg}
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <h4 className={styles.cardTitle} style={{ fontSize: "16px" }}>{b.title}</h4>
                    <Link href={`/blog/${b.id}`} className={styles.readMoreLink} style={{ marginTop: "auto" }}>
                      Read Article →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
