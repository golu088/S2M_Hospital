"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import initialDepartments from "@/public/content/departments.json";
import styles from "./departments.module.css";

interface Department {
  id: string;
  title: string;
  icon?: string;
  desc: string;
  image: string;
  status?: boolean;
  sequence?: number;
}

export default function DepartmentsSection() {
  const [departmentsData, setDepartmentsData] = useState<Department[]>(initialDepartments);

  useEffect(() => {
    axios
      .get<Department[]>("/content/departments.json")
      .then((res) => {
        if (res.data && Array.isArray(res.data)) {
          setDepartmentsData(res.data);
        }
      })
      .catch((err) => console.error("Error fetching departments data via axios:", err));
  }, []);

  const processedDepartments = departmentsData
    .filter((item) => item.status !== false)
    .sort((a, b) => (Number(a.sequence ?? 0) - Number(b.sequence ?? 0)));

  return (
    <div className={styles.departmentsContainer}>
      {/* Hero Banner */}
      <div className={styles.heroBanner}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Our Departments</h1>
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>→</span>
            <span>Our Departments</span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className={styles.mainWrapper}>
        <div className={styles.departmentsGrid}>
          {processedDepartments.map((dept) => (
            <div key={dept.id} className={styles.departmentCard}>
              <div className={styles.imageWrapper}>
                <Image
                  src={dept.image}
                  alt={dept.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                  className={styles.cardImg}
                />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardHeaderRow}>
                  {/* <span className={styles.deptIcon}>{dept.icon}</span> */}
                  <h3 className={styles.cardTitle}>{dept.title}</h3>
                </div>
                <p className={styles.cardDesc}>{dept.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
