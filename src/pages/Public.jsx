import React from "react";
import "./Public.css";

export default function Public() {
  const generalInfo = {
    "Name of the School": "S S GYAN BHARTI",
    "Affiliation No.": "330669",
    "School Code": "65671",
    "Complete Address":
      "S S GYAN BHARTI, Ambedkar Chowk, Behta Benipatti, Distt. Madhubani, Bihar",
    "Principal Name & Qualification":
      "Dr. REETA JHA (M.Sc., B.Ed., M.A.(Edn.), Ph.D.)",
    "School Email ID": "ssgyanbharti@gmail.com",
    "Contact Details": "91-9472816634",
  };

  const documents = [
    { title: "Copies of Affiliation/Upgradation Letter", file: "/src/assets/pdfs/affiliationletter.pdf" },
    { title: "Copies of Society/Trust/Company Registration", file: "/src/assets/pdfs/trustcertificate.pdf" },
    { title: "Copy of No Objection Certificate (NOC)", file: "/src/assets/pdfs/noc.pdf" },
    { title: "Copies of Recognition Certificate under RTE Act, 2009", file: "/src/assets/pdfs/recognitioncertificate.pdf" },
    { title: "Copies of Valid Building Safety Certificate", file: "/src/assets/pdfs/building_safety_certificate.pdf" },
    { title: "Copies of Valid Fire Safety Certificate", file: "/src/assets/pdfs/firessgb-2023.pdf" },
    { title: "Copy Of The DEO Certificate Submitted By The School", file: "/src/assets/pdfs/deocertificate.pdf" },
    { title: "Copies of Valid Water Health And Sanitation Certificate", file: "/src/assets/pdfs/6watersampletestreport23.pdf" },
  ];

  const academics = [
    { title: "Fee Structure of the School", file: "/src/assets/pdfs/fee structure1.pdf" },
    { title: "Annual Academic Calendar", file: "/src/assets/pdfs/academic_calendar.pdf" },
    { title: "List of School Management Committee (SMC)", file: "/src/assets/pdfs/smc2022.pdf" },
    { title: "List of Parents Teachers Association (PTA) Members", file: "/src/assets/pdfs/parent teacher association1.pdf" },
    { title: "Last Three-Year Result of Board Examination", file: "/src/assets/pdfs/result2022.pdf" },
  ];

  const resultClassX = [
    { year: "2025", registered: 60, passed: 60, percentage: "100%", remarks: "-----" },
    { year: "2024", registered: 65, passed: 65, percentage: "100%", remarks: "-----" },
    { year: "2023", registered: 49, passed: 49, percentage: "100%", remarks: "-----" },
  ];

  const resultClassXII = [
    { year: "---", registered: "----", passed: "----", percentage: "----", remarks: "" },
    { year: "---", registered: "----", passed: "----", percentage: "----", remarks: "" },
    { year: "---", registered: "----", passed: "----", percentage: "----", remarks: "" },
  ];

  const staff = [
    { info: "Principal", details: "1" },
    { info: "Total No of Teachers", details: "35" },
    { info: "PGT", details: "7" },
    { info: "TGT", details: "12" },
    { info: "PRT", details: "12" },
    { info: "Teachers Section Ratio", details: "40:1" },
    { info: "Details of Special Educator", details: "NIRAJ KUMAR JHA - 1" },
    { info: "Details of Counsellor and Wellness Teacher", details: "COUNSELLOR - 1" },
  ];

  const infrastructure = {
    "Total Campus Area": "8276 Sq. Mtrs",
    "Number of Classrooms": "45",
    "Number of Laboratories": "5 (Science, Computer, Maths, Language, Composite)",
    "Number of Libraries": "1",
    "Internet Facility": "Available",
    "Number of Girls Toilets": "15",
    "Number of Boys Toilets": "18",
    "Sports Facilities": "Playground, Indoor Games, Athletics, Volleyball, Badminton",
  };

  return (
    <div className="public-container">
      {/* Header */}
      <div className="public-header">
        <h2>Mandatory Public Disclosure</h2>
        <p>
          In compliance with CBSE guidelines, the following mandatory disclosure
          information is provided for transparency and public reference.
        </p>
      </div>

      {/* General Information */}
      <div className="public-section card">
        <h3>General Information</h3>
        {Object.entries(generalInfo).map(([key, value], index) => (
          <div key={index} className="detail-row">
            <span className="detail-label">{key}</span>
            <span className="detail-value">{value}</span>
          </div>
        ))}
      </div>

      {/* Documents Section */}
      <div className="public-section card">
        <h3>Documents and Information</h3>
        {documents.map((doc, index) => (
          <div key={index} className="detail-row">
            <span className="detail-label">{doc.title}</span>
            <a href={doc.file} target="_blank" rel="noopener noreferrer" className="detail-link">
              View PDF
            </a>
          </div>
        ))}
      </div>

      {/* Result and Academics Section */}
      <div className="public-section card">
        <h3>Result and Academics</h3>
        {academics.map((item, index) => (
          <div key={index} className="detail-row">
            <span className="detail-label">{item.title}</span>
            <a href={item.file} target="_blank" rel="noopener noreferrer" className="detail-link">
              View PDF
            </a>
          </div>
        ))}
      </div>

      {/* Result Class X */}
      <div className="public-section card">
        <h3>Result Class X</h3>
        {resultClassX.map((row, index) => (
          <div key={index} className="detail-row">
            <span className="detail-label">Year {row.year}</span>
            <span className="detail-value">
              Registered: {row.registered}, Passed: {row.passed}, Pass %: {row.percentage}, Remarks: {row.remarks}
            </span>
          </div>
        ))}
      </div>

      {/* Result Class XII */}
      <div className="public-section card">
        <h3>Result Class XII</h3>
        {resultClassXII.map((row, index) => (
          <div key={index} className="detail-row">
            <span className="detail-label">Year {row.year}</span>
            <span className="detail-value">
              Registered: {row.registered}, Passed: {row.passed}, Pass %: {row.percentage}, Remarks: {row.remarks}
            </span>
          </div>
        ))}
      </div>

      {/* Staff (Teaching) */}
      <div className="public-section card">
        <h3>Staff (Teaching)</h3>
        {staff.map((row, index) => (
          <div key={index} className="detail-row">
            <span className="detail-label">{row.info}</span>
            <span className="detail-value">{row.details}</span>
          </div>
        ))}
      </div>

      {/* School Infrastructure */}
      <div className="public-section card">
        <h3>School Infrastructure</h3>
        {Object.entries(infrastructure).map(([key, value], index) => (
          <div key={index} className="detail-row">
            <span className="detail-label">{key}</span>
            <span className="detail-value">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
