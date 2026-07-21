"use client";

import { useState, useEffect } from "react";

export default function AboutTypingSegment() {
  const fullText = "Hospital Located on Ayodhya–Gonda Road";
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === fullText.length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 3000);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      const timeout = setTimeout(() => setReverse(false), 500);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 35 : 70);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse]);

  return (
    <span
      style={{
        color: "#0b4c7d",
        fontWeight: 700,
        display: "inline-block",
        borderRight: "3px solid #ad005a",
        paddingRight: "4px",
        marginLeft: "8px",
      }}
    >
      {fullText.substring(0, subIndex)}
    </span>
  );
}
