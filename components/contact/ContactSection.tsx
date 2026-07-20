"use client";

import { useState } from "react";
import styles from "./contact.module.css";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    phone: "",
    email: "",
    message: "",
    isCaptchaVerified: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        firstName: "",
        phone: "",
        email: "",
        message: "",
        isCaptchaVerified: false,
      });
    }, 4000);
  };

  return (
    <div className={styles.contactContainer} id="contact">
      {/* Top Row: Map + Contact Us Card */}
      <div className={styles.topGrid}>
        {/* Left Box: Google Map */}
        <div className={styles.mapWrapper}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.5647291079367!2d81.9615!3d26.9175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDU1JzAzLjAiTiA4McKwNTcnNDEuNCJF!5e0!3m2!1sen!2sin!4v1625000000000!5m2!1sen!2sin"
            className={styles.mapIframe}
            allowFullScreen={false}
            loading="lazy"
            title="S2M Hospital Location Map"
          ></iframe>
        </div>

        {/* Right Box: Contact Details Card */}
        <div className={styles.infoCard}>
          <h2 className={styles.infoTitle}>Contact Us</h2>
          <p className={styles.infoDesc}>
            Reach out to us for any inquiries or support. Our dedicated team is
            here to assist you with all your healthcare needs.
          </p>

          <div className={styles.infoDetailGroup}>
            <div className={styles.infoDetailItem}>
              <span className={styles.infoIcon}></span>
              <div>
                Opposite Parag Dairy, Gonda Ayodhya Road, Ummedjyot, Gonda
                271123
              </div>
            </div>

            <div className={styles.infoDetailItem}>
              <span className={styles.infoIcon}></span>
              <div>+919214105051, +919214205051</div>
            </div>

            <div className={styles.infoDetailItem}>
              <span className={styles.infoIcon}></span>
              <div>info@s2mhospital.com</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Get In Touch Form Card */}
      <div className={styles.formCard}>
        <h2 className={styles.formTitle}>Get In Touch!</h2>

        {submitted ? (
          <div
            style={{
              padding: "20px",
              backgroundColor: "#dcfce7",
              color: "#166534",
              borderRadius: "6px",
              fontWeight: "600",
              textAlign: "center",
              marginTop: "20px",
            }}
          >
            ✓ Thank you! Your message has been sent successfully. We will get
            back to you shortly.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ marginTop: "24px" }}>
            <div className={styles.formGridTwoCol}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>First Name</label>
                <input
                  type="text"
                  placeholder="First Name"
                  className={styles.inputField}
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Phone Number</label>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className={styles.inputField}
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Email</label>
              <input
                type="email"
                placeholder="Email"
                className={styles.inputField}
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Message</label>
              <textarea
                placeholder="Message"
                className={styles.textareaField}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                required
              ></textarea>
            </div>

            {/* reCAPTCHA Box */}
            <div className={styles.captchaBox}>
              <label className={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  style={{ width: "18px", height: "18px", cursor: "pointer" }}
                  checked={formData.isCaptchaVerified}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      isCaptchaVerified: e.target.checked,
                    })
                  }
                  required
                />
                I'm not a robot
              </label>
              <div className={styles.captchaIcon}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="#387b9f">
                  <path d="M12 2A10 10 0 1022 12 10 10 0 0012 2zm0 18a8 8 0 118-8 8 8 0 01-8 8z" />
                </svg>
                reCAPTCHA
              </div>
            </div>

            <button type="submit" className={styles.submitBtn}>
              Submit
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
