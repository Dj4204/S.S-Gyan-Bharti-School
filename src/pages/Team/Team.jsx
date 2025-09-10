import React from "react";
import principalImg from "../../assets/principal.jpg";
import directorImg from "../../assets/director.jpg";
import managerImg from "../../assets/manager.jpg";
import accountantImg from "../../assets/accountant.jpg";

export default function Team() {
  const members = [
    {
      name: "Mrs. Reeta Jha",
      role: "Principal",
      img: principalImg,
      desc: "Dedicated to nurturing students with values, knowledge, and creativity.",
    },
    {
      name: "Mr. Amresh Mishra",
      role: "Director",
      img: directorImg,
      desc: "Provides strategic vision and ensures quality education.",
    },
    {
      name: "Dr. Hari Bhushan Jha",
      role: "Manager",
      img: managerImg,
      desc: "Responsible for administration and smooth school operations.",
    },
    {
      name: "Mr. Amarnath Mishra",
      role: "Accountant",
      img: accountantImg,
      desc: "Manages financial records with transparency and dedication.",
    },
  ];

  return (
    <div className="team-page">
      <h1 className="team-title">Our Team</h1>
      <div className="team-grid">
        {members.map((member, index) => (
          <div className="team-card" key={index}>
            <img src={member.img} alt={member.name} className="team-img" />
            <h2 className="team-name">{member.name}</h2>
            <p className="team-role">{member.role}</p>
            <p className="team-desc">{member.desc}</p>
          </div>
        ))}
      </div>

      {/* ✅ Inline CSS */}
      <style>{`
        .team-page {
          min-height: 100vh;
          background-color: #001f3f; /* same bg as app.js */
          padding: 50px 20px;
          box-sizing: border-box;
          color: #fff;
          text-align: center;
        }

        .team-title {
          font-size: 36px;
          font-weight: 800;
          margin-bottom: 40px;
          color: #f1f1f1;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 24px;
          max-width: 1100px;
          margin: 0 auto;
        }

        .team-card {
          background: #ffffff;
          color: #002855;
          border-radius: 16px;
          padding: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .team-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.35);
        }

        .team-img {
          width: 140px;
          height: 140px;
          object-fit: cover;
          border-radius: 50%;
          border: 4px solid #002855;
          margin-bottom: 15px;
        }

        .team-name {
          font-size: 20px;
          font-weight: 700;
          margin: 8px 0 4px 0;
        }

        .team-role {
          font-size: 16px;
          font-weight: 600;
          color: #e0078d;
          margin-bottom: 10px;
        }

        .team-desc {
          font-size: 15px;
          line-height: 1.6;
          color: #333;
        }
      `}</style>
    </div>
  );
}
