"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import initialCareers from "@/public/content/careers.json";
import styles from "./career.module.css";

interface JobPosition {
  id: string;
  title: string;
  department: string;
  status: boolean | string;
  sequence?: number;
  job_status?: string;
  type: string;
  experience: string;
  description: string;
  email_subject: string;
}

export default function CareerSection() {
  const [careersData, setCareersData] = useState<JobPosition[]>(initialCareers);

  useEffect(() => {
    axios
      .get<JobPosition[]>("/content/careers.json")
      .then((res) => {
        if (res.data && Array.isArray(res.data)) {
          setCareersData(res.data);
        }
      })
      .catch((err) => console.error("Error fetching careers data via axios:", err));
  }, []);

  const processedCareers = careersData
    .filter((item) => item.status !== false)
    .sort((a, b) => (Number(a.sequence ?? 0) - Number(b.sequence ?? 0)));

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    role: "",
    experience: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        fullName: "",
        mobile: "",
        role: "",
        experience: "",
        message: "",
      });
    }, 4000);
  };

  return (
    <div className={styles.careerContainer} id="careers">
      {/* Hero Banner */}
      <section className={styles.heroBanner}>
        <div className={styles.heroContent}>
          <span className={styles.hospitalTag}>S2 Multispeciality Hospital</span>
          <h1 className={styles.heroTitle}>Careers & Current Openings</h1>
          <p className={styles.heroSubtitle}>
            Join the hospital team and help deliver compassionate, dependable
            care for families in Gonda.
          </p>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className={styles.openingsSection}>
        <span className={styles.sectionTag}>Current Job Openings</span>
        <h2 className={styles.mainTitle}>
          Open positions at S2 Multispeciality Hospital
        </h2>

        <div className={styles.jobsGrid}>
          {processedCareers.map((job) => (
            <div key={job.id} className={styles.jobCard}>
              <div className={styles.cardHeaderRow}>
                <h3 className={styles.jobTitle}>{job.title}</h3>
                <span className={styles.openBadge}>{job.job_status || "Open"}</span>
              </div>
              <div className={styles.deptText}>{job.department}</div>

              <div className={styles.detailsList}>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Type</span>
                  <span className={styles.detailValue}>{job.type}</span>
                </div>
                <div className={styles.detailRow}>
                  <span className={styles.detailLabel}>Experience</span>
                  <span className={styles.detailValue}>{job.experience}</span>
                </div>
              </div>

              <p className={styles.jobDesc}>{job.description}</p>

              <a
                href={`mailto:info@s2mhospital.com?subject=${encodeURIComponent(
                  job.email_subject
                )}`}
                className={styles.applyBtn}
              >
                Apply by Email
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Application Form Banner */}
      <section className={styles.formBanner}>
        <div className={styles.formBannerContent}>
          {/* Left Column Text & Badges */}
          <div className={styles.formLeft}>
            <span className={styles.applyNowTag}>APPLY NOW</span>
            <h2 className={styles.formLeftTitle}>
              Send your profile to the hospital team.
            </h2>
            <p className={styles.formLeftSubtitle}>
              Applicants can call the hospital or email their CV with role
              name, contact number, and experience details.
            </p>

            <div className={styles.contactsRow}>
              <a href="tel:+919214105051" className={styles.contactBadge}>
                📞 +919214105051
              </a>
              <a
                href="mailto:info@s2mhospital.com"
                className={styles.contactBadge}
              >
                ✉️ info@s2mhospital.com
              </a>
            </div>
          </div>

          {/* Right Column Form Card */}
          <div className={styles.formCard}>
            {submitted ? (
              <div
                style={{
                  padding: "24px",
                  backgroundColor: "#dcfce7",
                  color: "#166534",
                  borderRadius: "8px",
                  fontWeight: "600",
                  textAlign: "center",
                }}
              >
                ✓ Thank you! Your application profile has been submitted
                successfully. Our HR team will reach out to you shortly.
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className={styles.formGridTwoCol}>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Full Name</label>
                    <input
                      type="text"
                      placeholder="Applicant name"
                      className={styles.inputField}
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Mobile Number</label>
                    <input
                      type="tel"
                      placeholder="+91"
                      className={styles.inputField}
                      value={formData.mobile}
                      onChange={(e) =>
                        setFormData({ ...formData, mobile: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className={styles.formGridTwoCol}>
                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>
                      Role Applied For
                    </label>
                    <select
                      className={styles.selectField}
                      value={formData.role}
                      onChange={(e) =>
                        setFormData({ ...formData, role: e.target.value })
                      }
                      required
                    >
                      <option value="">Select role</option>
                      {careersData.map((job) => (
                        <option key={job.id} value={job.title}>
                          {job.title}
                        </option>
                      ))}
                      <option value="Other">Other Position</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.formLabel}>Experience</label>
                    <input
                      type="text"
                      placeholder="Example: 2 years"
                      className={styles.inputField}
                      value={formData.experience}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          experience: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Message</label>
                  <textarea
                    placeholder="Briefly share your qualification and experience"
                    className={styles.textareaField}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                  ></textarea>
                </div>

                <button type="submit" className={styles.submitBtn}>
                  Prepare Application
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
