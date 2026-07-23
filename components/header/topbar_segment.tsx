"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";
import initialTopbar from "@/public/content/topbar.json";
import styles from "./header.module.css";

export interface SocialMediaItem {
  icon: string;
  value: string;
  label?: string;
  level?: string;
  status: boolean;
  is_show_label: boolean;
  tooltip?: string;
}

interface TopBarData {
  phone: string;
  email: string;
  location: string;
  socialMedia: SocialMediaItem[];
}

export default function TopBarSegment() {
  const [topbar, setTopbar] = useState<TopBarData>(initialTopbar);

  useEffect(() => {
    axios
      .get<TopBarData>("/content/topbar.json")
      .then((res) => {
        if (res.data) {
          setTopbar(res.data);
        }
      })
      .catch((err) => console.error("Error fetching topbar data via axios:", err));
  }, []);

  return (
    <div className={styles.topbar}>
      <div className={styles.leftSection}>
        <span className={styles.infoItem}>
          <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
          {topbar.phone}
        </span>
        <span className={styles.infoItem}>
          <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
          </svg>
          {topbar.email}
        </span>
        <span className={styles.infoItem}>
          <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
          </svg>
          {topbar.location}
        </span>
      </div>

      <div className={styles.rightSection}>
        {topbar.socialMedia
          ?.filter((item) => item.status !== false)
          .map((item, index) => {
            const itemLabel = item.label || item.level || "Social Link";
            const tooltipText = item.tooltip || itemLabel;

            return (
              <a
                key={index}
                href={item.value || "#"}
                target="_blank"
                rel="noopener noreferrer"
                title={tooltipText}
                data-tooltip={tooltipText}
                className={styles.socialBadge}
                style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
              >
                {item.icon && (
                  <Image
                    src={item.icon}
                    alt={itemLabel}
                    width={16}
                    height={16}
                    style={{ borderRadius: "50%", objectFit: "cover" }}
                  />
                )}
                {item.is_show_label && (
                  <span className={styles.socialLabelText}>{itemLabel}</span>
                )}
              </a>
            );
          })}
      </div>
    </div>
  );
}
