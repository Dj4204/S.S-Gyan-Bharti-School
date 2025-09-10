import React from "react";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerContainer}>
        
        {/* Left Section - Info */}
        <div style={styles.footerInfo}>
          <h2 style={styles.schoolName}>S.S Gyan Bharti</h2>
          <p>Ambedkar Chowk, Behta, Madhubani</p>
          <p style={styles.copy}>
            © {new Date().getFullYear()} S.S Gyan Bharti. All Rights Reserved.
          </p>
        </div>

        {/* Right Section - Social Links */}
        <div style={styles.footerSocial}>
          <h3 style={styles.heading}>Connect With Us</h3>
          <div style={styles.socialLinks}>
            <a
              href="https://www.instagram.com/editwalaindia?igsh=MXhrNmltYzhxZmxv"
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...styles.socialBtn, ...styles.instagram }}
            >
              Instagram
            </a>
            <a
              href="https://wa.me/918873982856?text=hii%20dev%20jha"
              target="_blank"
              rel="noopener noreferrer"
              style={{ ...styles.socialBtn, ...styles.whatsapp }}
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Note */}
      <p style={styles.designedBy}>
        Designed with ❤ by <strong>Dev Jha (8873982856)</strong>
      </p>
    </footer>
  );
}

const styles = {
  footer: {
    background: "#0f172a",
    color: "#fff",
    padding: "40px 20px 20px",
    textAlign: "center",
  },
  footerContainer: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    maxWidth: "1100px",
    margin: "auto",
    textAlign: "left",
  },
  footerInfo: {
    flex: 1,
    minWidth: "220px",
    margin: "10px",
  },
  schoolName: {
    fontSize: "1.5rem",
    color: "#facc15",
    marginBottom: "10px",
  },
  copy: {
    fontSize: "0.95rem",
    marginTop: "6px",
  },
  heading: {
    color: "#facc15",
    marginBottom: "10px",
  },
  footerSocial: {
    flex: 1,
    minWidth: "220px",
    margin: "10px",
  },
  socialLinks: {
    display: "flex",
    gap: "10px",
    marginTop: "8px",
  },
  socialBtn: {
    textDecoration: "none",
    padding: "8px 14px",
    borderRadius: "6px",
    fontSize: "0.9rem",
    fontWeight: 600,
    transition: "all 0.3s ease",
    color: "white",
  },
  instagram: {
    background: "#e4405f",
  },
  whatsapp: {
    background: "#25d366",
  },
  designedBy: {
    marginTop: "25px",
    fontSize: "0.9rem",
    color: "#facc15",
    textAlign: "center",
    borderTop: "1px solid rgba(255,255,255,0.2)",
    paddingTop: "15px",
  },
};
