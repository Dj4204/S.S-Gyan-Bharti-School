import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Thank you! We have received your message.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Contact Us</h2>
      <div style={styles.content}>
        {/* Left Side */}
        <div style={styles.infoBox}>
          <h3 style={styles.subHeading}>School Details</h3>
          <p><strong>📍 Address:</strong> Ambedkar Chowk (Behta),Benipatti, Madhubani, Bihar [847223]</p>
          <p><strong>📞 Phone:</strong> 8873982856</p>
          <p><strong>📧 Email:</strong> devjha948@gmail.com</p>
          <p><strong>🌐 Website:</strong> ssgyanbharti.edu.in</p>

          <div style={styles.mapContainer}>
            <iframe
              title="Hari Anand College Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28832.8247!2d85.993!3d26.352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed8f!2sMadhubani!5e0!3m2!1sen!2sin!4v1694000000000!5m2!1sen!2sin"
              width="100%"
              height="220"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Right Side */}
        <div style={styles.formBox}>
          <h3 style={styles.subHeading}>Send Us a Message</h3>
          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              rows="5"
              required
              style={styles.textarea}
            ></textarea>
            <button type="submit" style={styles.button}>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

// 🎨 Inline CSS Styles
const styles = {
  container: {
    padding: "60px",
    background: "linear-gradient(to right, #0f172a, #1e293b)",
    color: "white",
    textAlign: "center",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "40px",
    color: "#facc15",
  },
  content: {
    display: "flex",
    gap: "40px",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  infoBox: {
    background: "#ffffff",
    color: "#333",
    padding: "25px",
    borderRadius: "12px",
    width: "420px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
    textAlign: "left",
  },
  formBox: {
    background: "#ffffff",
    color: "#333",
    padding: "25px",
    borderRadius: "12px",
    width: "420px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
    textAlign: "left",
  },
  subHeading: {
    marginBottom: "15px",
    color: "#0077b6",
  },
  mapContainer: {
    marginTop: "20px",
    borderRadius: "10px",
    overflow: "hidden",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    marginBottom: "15px",
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    outline: "none",
  },
  textarea: {
    marginBottom: "15px",
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    outline: "none",
  },
  button: {
    background: "#0077b6",
    color: "white",
    border: "none",
    padding: "12px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "600",
    transition: "background 0.3s ease",
  },
};
