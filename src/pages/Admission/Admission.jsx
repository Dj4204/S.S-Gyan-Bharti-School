import React from "react";

export default function Admission() {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Admission Information</h2>

      {/* Intro */}
      <p style={styles.intro}>
        S.S Gyan Bharti School offers education from <strong>Class 1 to Class 10</strong>.
        We provide quality education with focus on academics, discipline, and overall development of students.
      </p>

      {/* Classes Offered */}
      <div style={styles.section}>
        <h3 style={styles.subHeading}>📘 Classes Offered</h3>
        <ul style={styles.list}>
          {Array.from({ length: 10 }, (_, i) => (
            <li key={i}>Class {i + 1}</li>
          ))}
        </ul>
      </div>

      {/* Admission Procedure */}
      <div style={styles.section}>
        <h3 style={styles.subHeading}>📝 Admission Procedure</h3>
        <p>
          Admission forms are available at the school office. Parents/Guardians are required to:
        </p>
        <ul style={styles.list}>
          <li>Fill out the admission form.</li>
          <li>Submit the required documents.</li>
          <li>Attend a short interaction/entrance test (if applicable).</li>
          <li>Pay the admission fees to confirm the seat.</li>
        </ul>
      </div>

      {/* Eligibility */}
      <div style={styles.section}>
        <h3 style={styles.subHeading}>✅ Eligibility Criteria</h3>
        <p>
          Admission is open to all children irrespective of caste, creed or religion. 
          Minimum age for admission in Class 1 is <strong>6 years</strong>.
        </p>
      </div>

      {/* Documents Required */}
      <div style={styles.section}>
        <h3 style={styles.subHeading}>📂 Documents Required</h3>
        <ul style={styles.list}>
          <li>Birth Certificate</li>
          <li>Transfer Certificate (for Class 2 and above)</li>
          <li>Aadhaar Card (Student & Parents)</li>
          <li>Passport size photographs (4 copies)</li>
        </ul>
      </div>

      {/* Contact */}
      <div style={styles.section}>
        <h3 style={styles.subHeading}>📞 Contact for Admission</h3>
        <p><strong>Phone:</strong> 8873982856</p>
        <p><strong>Email:</strong> devjha948@gmail.com</p>
      </div>
    </div>
  );
}

// 🎨 Inline CSS
const styles = {
  container: {
    padding: "50px",
    background: "linear-gradient(to right, #0f172a, #1e293b)",
    color: "white",
    minHeight: "100vh",
  },
  heading: {
    fontSize: "2rem",
    marginBottom: "20px",
    textAlign: "center",
    color: "#facc15",
  },
  intro: {
    textAlign: "center",
    maxWidth: "700px",
    margin: "0 auto 40px",
    fontSize: "1.1rem",
    lineHeight: "1.6",
  },
  section: {
    background: "#ffffff",
    color: "#333",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "25px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
  },
  subHeading: {
    marginBottom: "10px",
    color: "#0077b6",
  },
  list: {
    paddingLeft: "20px",
    lineHeight: "1.8",
  },
};
