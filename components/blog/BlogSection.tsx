"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import initialBlogs from "@/public/content/blogs.json";
import styles from "./blog.module.css";

export interface BlogPost {
  id: string;
  title: string;
  desc: string;
  image: string;
  status?: boolean;
  sequence?: number;
  date?: string;
  author?: string;
  category?: string;
}

export default function BlogSection() {
  const [blogsData, setBlogsData] = useState<BlogPost[]>(initialBlogs);

  useEffect(() => {
    axios
      .get<BlogPost[]>("/content/blogs.json")
      .then((res) => {
        if (res.data && Array.isArray(res.data)) {
          setBlogsData(res.data);
        }
      })
      .catch((err) => console.error("Error fetching blogs data via axios:", err));
  }, []);

  const processedBlogs = blogsData
    .filter((item) => item.status !== false)
    .sort((a, b) => (a.sequence ?? 0) - (b.sequence ?? 0));

  return (
    <div className={styles.blogContainer}>
      {/* Hero Banner */}
      <div className={styles.heroBanner}>
        <h1 className={styles.heroTitle}>Health Blogs</h1>
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span className={styles.crumbSep}>❯</span>
          <span>Blogs</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className={styles.mainWrapper}>
        <div className={styles.blogGrid}>
          {processedBlogs.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className={styles.blogCard}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                  className={styles.cardImg}
                />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{post.title}</h3>
                <p className={styles.cardDesc}>{post.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
