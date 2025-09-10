import React from "react";
import principalImg from "../../assets/principal.jpg"; // 👈 अपना principal image रखो

export default function PrincipalsDesk() {
  return (
    <div className="principal-page">
      <div className="principal-card">
        {/* Principal Image */}
        <div className="principal-img-wrapper">
          <img src={principalImg} alt="Principal" className="principal-img" />
        </div>

        {/* Title */}
        <h1 className="principal-title">From the Principal's Desk</h1>

        {/* Message */}
        <p className="principal-intro">Dear Parents,</p>
        <p className="principal-text">
          Creative children look to school teachers for guidance and encouragement
          and healthy guidance helps them explore their hidden abilities. Such children
          mostly don’t follow the beaten track and decide their own course of action.
          They choose to do things differently in a more creative manner. Teachers act
          as facilitators who kindle their creativity at an early age and help them
          realise their potential and come up with wonderful results.
        </p>

        <p className="principal-text">
          For all-round development, students need proper counselling not only by the
          teachers but also by you. Here, teachers continue to stay passionate about
          their profession.
        </p>

        <p className="principal-text">
          I strongly support the noted author <span className="accent">Shiv Khera</span> 
          when he says, <span className="accent">“Educating the mind without morals creates
          a maniac in the society.”</span> Great care while teaching children is the
          demand of modern times. All-round development of students is necessary in order
          to see them come up with flying colours and turn their dreams into reality.
        </p>

        <p className="principal-text">
          Let’s aim to produce the best and forget the rest.
        </p>

        {/* Signature */}
        <div className="principal-signature">
          <p>Sincerely,</p>
          <p className="principal-name">Reeta Jha</p>
          <p className="principal-qual">M.Sc, B.Ed, M.A (Edn)</p>
          <p className="principal-role">(Principal)</p>
        </div>
      </div>

      {/* ✅ Inline CSS */}
      <style>{`
        .principal-page {
          min-height: 100vh;
          background-color: #001f3f;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px 24px;
          box-sizing: border-box;
          color: #f1f1f1;
        }

        .principal-card {
          width: 100%;
          max-width: 980px;
          background: #ffffff;
          color: #002855;
          border-radius: 18px;
          padding: 40px;
          box-shadow: 0 18px 40px rgba(0, 18, 51, 0.45);
          border: 1px solid rgba(0, 40, 85, 0.08);
          transition: transform 0.28s ease, box-shadow 0.28s ease;
        }

        .principal-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 26px 60px rgba(0, 18, 51, 0.55);
        }

        .principal-img-wrapper {
          display: flex;
          justify-content: center;
          margin-bottom: 20px;
        }

        .principal-img {
          width: 180px;
          height: 180px;
          object-fit: cover;
          border-radius: 50%;
          border: 4px solid #002855;
          box-shadow: 0 6px 18px rgba(0, 18, 51, 0.35);
        }

        .principal-title {
          font-size: 30px;
          text-align: center;
          margin: 0 0 24px 0;
          font-weight: 800;
          color: #002855;
        }

        .accent {
          position: relative;
          color: #000000; /* 🔹 Black accent */
          font-weight: 700;
        }

        .principal-intro {
          font-size: 18px;
          font-weight: 600;
          color: #12304c;
          margin-bottom: 10px;
        }

        .principal-text {
          color: #12304c;
          font-size: 17px;
          line-height: 1.8;
          margin-bottom: 16px;
          text-align: justify;
        }

        .principal-signature {
          margin-top: 30px;
          text-align: right;
          color: #002855;
          font-size: 16px;
        }

        .principal-name {
          font-weight: 700;
          font-size: 18px;
        }

        .principal-qual {
          font-size: 15px;
          color: #555;
        }

        .principal-role {
          font-size: 15px;
          color: #333;
          font-style: italic;
        }

        @media (max-width: 880px) {
          .principal-card {
            padding: 28px;
            border-radius: 14px;
          }
          .principal-title {
            font-size: 26px;
          }
          .principal-text {
            font-size: 16px;
          }
        }

        @media (max-width: 480px) {
          .principal-card {
            padding: 20px;
          }
          .principal-title {
            font-size: 22px;
          }
          .principal-text {
            font-size: 15px;
          }
          .principal-img {
            width: 140px;
            height: 140px;
          }
        }
      `}</style>
    </div>
  );
}
