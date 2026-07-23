"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import initialGallery from "@/public/content/gallery.json";
import styles from "./gallery.module.css";

interface GalleryItem {
  id: string;
  title: string;
  image: string;
  status?: boolean;
  sequence?: number;
}

export default function GallerySection() {
  const [galleryData, setGalleryData] = useState<GalleryItem[]>(initialGallery);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    axios
      .get<GalleryItem[]>("/content/gallery.json")
      .then((res) => {
        if (res.data && Array.isArray(res.data)) {
          setGalleryData(res.data);
        }
      })
      .catch((err) => console.error("Error fetching gallery data via axios:", err));
  }, []);

  const processedGallery = galleryData
    .filter((item) => item.status !== false)
    .sort((a, b) => (Number(a.sequence ?? 0) - Number(b.sequence ?? 0)));

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev === 0 ? processedGallery.length - 1 : prev - 1) : null
    );
  }, [processedGallery.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev === processedGallery.length - 1 ? 0 : prev + 1) : null
    );
  }, [processedGallery.length]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, showPrev, showNext]);

  return (
    <div className={styles.galleryContainer}>
      {/* Hero Banner */}
      <div className={styles.heroBanner}>
        <h1 className={styles.heroTitle}>Gallery</h1>
        <div className={styles.breadcrumb}>
          <Link href="/">⌂ Home</Link>
          <span className={styles.crumbSep}>❯</span>
          <span>Gallery</span>
        </div>
      </div>

      {/* Main Gallery Grid */}
      <div className={styles.mainWrapper}>
        <div className={styles.galleryGrid}>
          {processedGallery.map((item, index) => (
            <div
              key={item.id}
              className={styles.galleryCard}
              onClick={() => openLightbox(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && openLightbox(index)}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                  className={styles.cardImg}
                />
                <div className={styles.zoomOverlay}>
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                  <span>Click to Enlarge</span>
                </div>
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && processedGallery[selectedIndex] && (
        <div className={styles.lightboxOverlay} onClick={closeLightbox}>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={closeLightbox} aria-label="Close Lightbox">
              ✕
            </button>
            
            <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={showPrev} aria-label="Previous Image">
              ❮
            </button>

            <div className={styles.lightboxMedia}>
              <Image
                src={processedGallery[selectedIndex].image}
                alt={processedGallery[selectedIndex].title}
                width={900}
                height={600}
                className={styles.lightboxImg}
                priority
              />
              <div className={styles.lightboxCaption}>
                <h3>{galleryData[selectedIndex].title}</h3>
                <span className={styles.imageCounter}>
                  {selectedIndex + 1} of {galleryData.length}
                </span>
              </div>
            </div>

            <button className={`${styles.navBtn} ${styles.nextBtn}`} onClick={showNext} aria-label="Next Image">
              ❯
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

