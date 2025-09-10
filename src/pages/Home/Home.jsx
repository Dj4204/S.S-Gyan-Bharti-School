import React from "react";
import Banner from "../../components/Banner";

const Home = () => {
  return (
    <div>
      <Banner />

      <section className="home-section">
        <h1 className="home-title">
          Welcome to <span>S.S Gyan Bharti</span>
        </h1>
        <p className="home-subtitle">
          A place where <span>knowledge</span> meets <span>excellence</span>.  
          We focus on nurturing young minds with quality education, discipline,  
          and holistic development to create future leaders.
        </p>
        <button className="explore-btn">Explore More</button>
      </section>

      <style>{`
        .home-section {
          background: linear-gradient(to right, #004e92, #000428);
          color: white;
          padding: 80px 20px;
          text-align: center;
        }

        .home-title {
          font-size: 3rem;
          margin-bottom: 20px;
          animation: fadeInDown 1s ease-in-out;
        }

        .home-title span {
          color: #ffd700;
        }

        .home-subtitle {
          font-size: 1.3rem;
          margin-bottom: 30px;
          line-height: 1.6;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
        }

        .home-subtitle span {
          color: #ffd700;
          font-weight: bold;
        }

        .explore-btn {
          background: #ffd700;
          color: #000;
          border: none;
          padding: 12px 25px;
          border-radius: 25px;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s ease-in-out;
        }

        .explore-btn:hover {
          background: #fff;
          color: #004e92;
          transform: scale(1.05);
        }

        /* Animation */
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
