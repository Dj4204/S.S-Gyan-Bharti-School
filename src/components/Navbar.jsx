import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <header className="navbar">
      {/* Logo */}
      <h2 className="logo">S.S Gyan Bharti</h2>

      {/* Hamburger (mobile only) */}
      <div
        className={`hamburger ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Navbar Links */}
      <nav className={`nav-links ${isOpen ? "open" : ""}`}>
        <ul>
          <li><Link to="/">Home</Link></li>

          <li className="dropdown">
            <span onClick={() => toggleDropdown("about")}>About Us ▾</span>
            {activeDropdown === "about" && (
              <ul className="dropdown-content">
                <li><Link to="/about">About</Link></li>
                <li><Link to="/aims-objectives">Aims & Objectives</Link></li>
                <li><Link to="/directors-desk">Director Desk</Link></li>
                <li><Link to="/principal-desk">Principal Desk</Link></li>
                <li><Link to="/team">Our Team</Link></li> {/* ✅ Fixed */}
              </ul>
            )}
          </li>

          <li className="dropdown">
            <span onClick={() => toggleDropdown("academics")}>Academics ▾</span>
            {activeDropdown === "academics" && (
              <ul className="dropdown-content">
                <li><Link to="/admission">Admission</Link></li>
                <li><Link to="/booklist">Booklist</Link></li>
                
              </ul>
            )}
          </li>

          
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/public">Public</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>
      </nav>

      {/* Inline CSS */}
      <style>{`
        .navbar {
          width: 100%;
          background: #002855;
          color: white;
          padding: 18px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          z-index: 1000;
        }

        .logo {
          margin: 0;
          font-size: 30px;
          font-weight: 800;
          color: #facc15;
          letter-spacing: 1px;
          text-shadow: 1px 1px 5px rgba(250, 204, 21, 0.4);
        }

        .nav-links ul {
          list-style: none;
          display: flex;
          gap: 2rem;
          margin: 0;
          padding: 0;
        }

        .nav-links a,
        .nav-links span {
          color: white;
          text-decoration: none;
          font-size: 18px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .nav-links a:hover,
        .nav-links span:hover {
          color: #facc15;
          text-shadow: 0 0 6px rgba(250, 204, 21, 0.6);
        }

        .dropdown-content {
          position: absolute;
          top: 100%;
          background: #003f7d;
          border-radius: 8px;
          padding: 10px;
          min-width: 220px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.6);
        }

        .dropdown-content li a {
          display: block;
          padding: 8px 12px;
          color: white;
          border-radius: 5px;
          transition: all 0.3s ease;
        }

        .dropdown-content li a:hover {
          background: #002855;
          color: #facc15;
          transform: translateX(5px);
        }

        .hamburger span {
          width: 32px;
          height: 3px;
          background: white;
          border-radius: 2px;
          transition: all 0.3s ease;
        }

        .hamburger.active span:nth-child(1) {
          transform: rotate(45deg) translate(6px, 6px);
        }
        .hamburger.active span:nth-child(2) {
          opacity: 0;
        }
        .hamburger.active span:nth-child(3) {
          transform: rotate(-45deg) translate(6px, -6px);
        }

        @media (max-width: 768px) {
          .hamburger {
            display: flex;
            flex-direction: column;
            gap: 6px;
            cursor: pointer;
          }
          .nav-links {
            display: none;
            position: absolute;
            top: 65px;
            right: 0;
            background: #003f7d;
            width: 260px;
            border-radius: 0 0 8px 8px;
            padding: 20px;
          }
          .nav-links.open {
            display: block;
          }
          .nav-links ul {
            flex-direction: column;
            gap: 1rem;
          }
          .dropdown-content {
            position: static;
            background: #002855;
            box-shadow: none;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
