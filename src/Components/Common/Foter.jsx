import styles from "../../styles/common/Footer.module.css";

const Foter = () => {
  
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.col}>
            <h3>Hind Steel Energy</h3>
            <p>
              Manufacturer of solar mounting structures
              and galvanized steel solutions for utility-scale projects.
            </p>
          </div>

          <div className={styles.col}>
            <h3>Quick Links</h3>
            <ul>
              <li>Home</li>
              <li>Products</li>
              <li>Services</li>
              <li>Projects</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className={styles.col}>
            <h3>Contact</h3>
            <p>Phone: 1-800-588-1810</p>
            <p>Email: info@hindsteel.com</p>
            <p>Location: India</p>
          </div>
        </div>

        <div className={styles.bottom}>
          © 2025 Hind Steel Energy. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Foter;
