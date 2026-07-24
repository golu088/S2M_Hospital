"use client";

import { useState, useEffect } from "react";

export default function AboutTypingSegment() {
  const fullText = "Hospital Located on Ayodhya–Gonda Road";
  const [subIndex, setSubIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  // Ensure component only animates after hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (subIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setSubIndex((prev) => prev + 1);
      }, 70);
      return () => clearTimeout(timeout);
    }
  }, [subIndex, mounted, fullText.length]);

  return (
    <span
      style={{
        color: "#8e004a",
        fontWeight: 600,
        fontSize: "28px",
        display: "inline-block",
        borderRight: mounted && subIndex < fullText.length ? "3px solid #ad005a" : "none",
        paddingRight: "4px",
        whiteSpace: "normal",
        wordBreak: "break-word",
      }}
    >
      {mounted ? fullText.substring(0, subIndex) : fullText}
    </span>
  );
}
