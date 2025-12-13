import { useState } from "react";
import styles from "../../styles/common/header.module.css";
import { FaPhone, FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      {/* TOP BAR */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarContainer}`}>
          <p>Galvanized Steel Structures for Solar & Power</p>

          <div className={styles.topRight}>
            <span>
              <FaPhone size={12} /> 1-800-588-1810
            </span>
            <a href="#">Download Brochure</a>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className={styles.navbar}>
        <div className={`container ${styles.navbarContainer}`}>
          {/* LOGO */}
          <div className={styles.logo}>
            <img src="/src/assets/logo.jpeg" alt="logo" />
            <div className={styles.brandText}>
              <h3>HIND STEEL</h3>
              <span>ENERGY</span>
            </div>
          </div>

          {/* DESKTOP MENU */}
          

            {!menuOpen   &&  (<ul className={styles.menu}>
              <li>Home</li>
            <li>Products</li>
            <li>Services</li>
            <li>Projects</li>

            {/* minor items */}
            <li className={styles.minor}>Quality Standards</li>
            <li className={styles.minor}>Certifications</li>
            <li className={styles.minor}>Blogs</li>
          </ul>)}
            

          {/* HAMBURGER */}
          <button
            className={styles.menuBtn}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <ul className={styles.mobileMenu}>
            <li>Home</li>
            <li>Products</li>
            <li>Services</li>
            <li>Projects</li>
            <li>Quality Standards</li>
            <li>Certifications</li>
            <li>Blogs</li>
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Header;
