"use client";

import { useState, useEffect } from "react";

export default function AboutTypingSegment() {
  const fullText = "Hospital Located on Ayodhya–Gonda Road";
  const [subIndex, setSubIndex] = useState(0);

  useEffect(() => {
    if (subIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setSubIndex((prev) => prev + 1);
      }, 70);
      return () => clearTimeout(timeout);
    }
  }, [subIndex]);

  return (
    <span
      style={{
        color: "#0b4c7d",
        fontWeight: 600,
        fontSize: "28px",
        display: "inline-block",
        borderRight: subIndex < fullText.length ? "3px solid #ad005a" : "none",
        paddingRight: "4px",
        whiteSpace: "nowrap",
      }}
    >
      {fullText.substring(0, subIndex)}
    </span>
  );
}
