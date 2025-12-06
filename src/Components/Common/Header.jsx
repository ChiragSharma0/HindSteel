import styles from "../../styles/common/header.module.css";
import { FaPhone } from "react-icons/fa";

const Header = () => {
  return (
    <header>

      {/* TOP BAR */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarContainer}`}>
          <p>Galvanized Steel Structures for Solar & Power</p>

          <div className={styles.topRight}>
            <span><FaPhone size={12}/> 1-800-588-1810</span>
            <a href="#">Download Brochure</a>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className={styles.navbar}>
        <div className={`container ${styles.navbarContainer}`}>

          <div className={styles.logo}>
            <img src="/src/assets/logo.png" alt="logo" />

            <div className={styles.brandText}>
              <h3>HIND STEEL</h3>
              <span>ENERGY</span>
            </div>
          </div>

          <ul className={styles.menu}>
            <li>Home</li>
            <li>Products</li>
            <li>Services</li>
            <li>Projects</li>
            <li>Quality Standards</li>
            <li>Certifications</li>
            <li>Blogs</li>
          </ul>
        </div>
      </nav>

    </header>
  );
};

export default Header;
