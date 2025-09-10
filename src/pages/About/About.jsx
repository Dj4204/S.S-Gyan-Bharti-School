import computerRoom from "../../assets/computerroom.jpg";
import labRoom from "../../assets/lab.jpg";
import libraryRoom from "../../assets/library.jpg";
import transportImg from "../../assets/transport.jpg";

const AboutPage = () => {
  return (
    <section className="about-page">
      {/* Header Section */}
      <div className="about-header">
        <h1>
          About <span>S.S Gyan Bharti</span>
        </h1>
        <div className="about-card">
          Our aim is to provide{" "}
          <span>total solution to students under one roof</span>. It is a place
          where the <span>social</span> and <span>emotional</span> needs of
          students are fulfilled with utmost care. Since its inception, the
          school has promised to be a{" "}
          <span>complete foundation for creative children</span>, guided and
          encouraged by dedicated teachers — true assets of society.
        </div>
      </div>

      {/* Main About Content */}
      <div className="about-content">
        <div className="about-card">
          <span>S.S Gyan Bharti</span> is an English Medium School, currently
          managing <span>Standard I to Standard X</span>. The school strongly
          believes in{" "}
          <span>moral, spiritual, ethical, and secular values</span> derived
          from the glorious Indian cultural heritage.
        </div>

        <div className="about-card">
          The school fosters <span>all-round growth</span> of each student —
          spiritually, intellectually, emotionally, and socially — helping them
          explore their hidden abilities while inculcating a deep love and
          appreciation for their culture and country.
        </div>

        <div className="about-card">
          The school accepts <span>day scholars</span> as per rules. Admission
          involves an <span>interview</span> with parents and child, followed by
          a normal test (subject to availability of seats). Parents/Guardians
          must produce{" "}
          <span>
            Birth Certificate, Transfer Certificate, Character Certificate, and
            Previous Exam Marksheets
          </span>{" "}
          at the time of admission.
        </div>

        <h2>Extra Curricular Activities</h2>
        <p>
          Spending years in the school enables students to acquire principles of
          conduct, purposeful living, and teamwork. Facilities are provided for
          a wide range of activities such as:
        </p>
        <ul>
          <li>⚽ Sports & Games</li>
          <li>🎨 Art & Craft</li>
          <li>🚌 Excursions</li>
          <li>🔬 Science Exhibitions</li>
          <li>🎉 Winter Carnivals</li>
          <li>🎭 Annual Concerts</li>
          <li>🇮🇳 Celebration of National Festivals</li>
          <li>🎶 Training in Music & Dance</li>
        </ul>
      </div>

      {/* Facilities Section with Cards */}
      <div className="facilities">
        <h2>Our Facilities</h2>
        <div className="facility-cards">
          <div className="card">
            <img src={computerRoom} alt="Computer Room" />
            <h3>Computer Room</h3>
            <p>
              A well-equipped computer lab where students gain hands-on
              experience with the latest technology and software.
            </p>
          </div>

          <div className="card">
            <img src={libraryRoom} alt="Library Room" />
            <h3>Library</h3>
            <p>
              A rich collection of books, magazines, and journals to encourage
              reading and independent learning.
            </p>
          </div>

          <div className="card">
            <img src={labRoom} alt="Laboratory" />
            <h3>Laboratory</h3>
            <p>
              Science labs designed to enhance practical learning and scientific
              curiosity among students.
            </p>
          </div>

          <div className="card">
            <img src={transportImg} alt="Transport" />
            <h3>Transport</h3>
            <p>
              Safe and reliable school transport facility covering all major
              routes for the convenience of students.
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .about-page {
          padding: 60px 40px;
          max-width: 1400px;
          margin: 0 auto;
          font-family: Arial, sans-serif;
          line-height: 1.8;
          background-color: #002855;
          color: #f1f1f1;
        }

        .about-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .about-header h1 {
          font-size: 2.8rem;
          margin-bottom: 30px;
          color: #fff;
        }
        .about-header h1 span {
          color: #ffcc00;
        }

        .about-card {
          background: rgba(255, 255, 255, 0.05);
          padding: 25px;
          border-radius: 15px;
          margin-bottom: 25px;
          line-height: 1.8;
          box-shadow: 0px 0px 15px rgba(255, 204, 0, 0.6);
          transition: transform 0.3s ease-in-out;
        }

        .about-card:hover {
          transform: translateY(-5px);
        }

        .about-card span {
          color: #ffcc00;
          font-weight: bold;
        }

        .about-content h2 {
          margin-top: 40px;
          color: #ffcc00;
          font-size: 1.8rem;
        }

        .about-content ul {
          margin: 15px 0 30px 20px;
          font-size: 1.05rem;
          color: #f5f5f5;
        }

        .facilities {
          margin-top: 50px;
          text-align: center;
        }
        .facilities h2 {
          font-size: 2rem;
          margin-bottom: 30px;
          color: #ffcc00;
        }

        .facility-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
        }

        .card {
          background: #fff;
          color: #002855;
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.3);
          padding: 20px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.5);
        }
        .card img {
          width: 100%;
          height: 180px;
          object-fit: cover;
          border-radius: 10px;
          margin-bottom: 15px;
        }
        .card h3 {
          margin: 10px 0;
          font-size: 1.4rem;
          color: #002855;
        }
        .card p {
          font-size: 0.95rem;
          color: #333;
        }

        @media (max-width: 768px) {
          .about-header h1 {
            font-size: 2rem;
          }
          .about-content h2 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutPage;
