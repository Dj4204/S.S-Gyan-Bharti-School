import { useEffect, useState } from "react";

// Import all banner images
import banner1 from "../assets/banner1.jpg";
import banner2 from "../assets/banner2.jpg";
import banner3 from "../assets/banner3.jpg";
import banner4 from "../assets/banner4.jpg";
import banner5 from "../assets/banner5.jpg";
import banner6 from "../assets/banner6.jpg";
import banner7 from "../assets/banner7.jpg";
import banner8 from "../assets/banner8.jpg";
import banner9 from "../assets/banner9.jpg";
import banner10 from "../assets/banner10.jpg";
import banner11 from "../assets/banner11.jpg";

const banners = [
  banner1, banner2, banner3, banner4, banner5,
  banner6, banner7, banner8, banner9, banner10, banner11
];

const Banner = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide every 4 sec
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
    return () => clearInterval(interval);
  }, [current]);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToSlide = (index) => {
    setCurrent(index);
  };

  return (
    <section className="banner">
      {/* Banner Image with Fade Effect */}
      <img
        src={banners[current]}
        alt={`School Banner ${current + 1}`}
        className="banner-img"
        key={current} // helps animation restart
      />

      {/* Overlay Gradient */}
      <div className="overlay"></div>

      {/* Overlay Text */}
      <div className="banner-text">
        <h1>
          Welcome to <span>S.S Gyan Bharti</span>
        </h1>
        <p>
          Empowering <span>Students</span> with <span>Knowledge</span> & Values
        </p>
        <button>Explore More</button>
      </div>

      {/* Navigation Arrows */}
      <button className="arrow left" onClick={prevSlide}>❮</button>
      <button className="arrow right" onClick={nextSlide}>❯</button>

      {/* Dots Navigation */}
      <div className="dots">
        {banners.map((_, index) => (
          <span
            key={index}
            className={`dot ${current === index ? "active" : ""}`}
            onClick={() => goToSlide(index)}
          ></span>
        ))}
      </div>

      <style>{`
        .banner {
          position: relative;
          width: 100%;
          height: 75vh;
          overflow: hidden;
        }
        .banner-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          animation: fadeIn 1s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0.4; }
          to { opacity: 1; }
        }

        /* Overlay Gradient */
        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.7));
        }

        /* Banner Text */
        .banner-text {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          color: white;
          text-shadow: 2px 2px 10px rgba(0,0,0,0.8);
          max-width: 90%;
          animation: slideUp 1s ease-out;
        }
        @keyframes slideUp {
          from { transform: translate(-50%, -30%); opacity: 0; }
          to { transform: translate(-50%, -50%); opacity: 1; }
        }
        .banner-text h1 {
          font-size: 3rem;
          margin: 0;
        }
        .banner-text h1 span {
          color: #ffd700;
        }
        .banner-text p {
          font-size: 1.3rem;
          margin: 15px 0;
          line-height: 1.6;
        }
        .banner-text p span {
          color: #ffd700;
          font-weight: bold;
        }
        .banner-text button {
          margin-top: 15px;
          padding: 12px 28px;
          font-size: 18px;
          border: none;
          border-radius: 30px;
          cursor: pointer;
          background: linear-gradient(90deg, #ffd700, #ff9900);
          color: #000;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .banner-text button:hover {
          background: linear-gradient(90deg, #ff9900, #ff6600);
          transform: scale(1.05);
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        }

        /* Arrows */
        .arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          font-size: 2.5rem;
          color: white;
          background: rgba(0,0,0,0.4);
          border: none;
          cursor: pointer;
          padding: 5px 12px;
          border-radius: 50%;
          transition: 0.3s;
        }
        .arrow:hover {
          background: rgba(0,0,0,0.7);
        }
        .left {
          left: 20px;
        }
        .right {
          right: 20px;
        }

        /* Dots */
        .dots {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
        }
        .dot {
          width: 12px;
          height: 12px;
          background: #ddd;
          border-radius: 50%;
          cursor: pointer;
          transition: 0.3s;
        }
        .dot.active {
          background: #ffd700;
          transform: scale(1.2);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .banner {
            height: 60vh;
          }
          .banner-text h1 {
            font-size: 2rem;
          }
          .banner-text p {
            font-size: 1rem;
          }
          .arrow {
            font-size: 1.8rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Banner;
