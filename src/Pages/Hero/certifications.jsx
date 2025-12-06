import styles from "../../styles/Pages/certifications.module.css";
import { FiCheckCircle, FiAward, FiShield, FiStar } from "react-icons/fi";

const Certifications = () => {
  return (
    <section className={styles.section}>
      <div className="container">

        <h2 className={styles.title}>Certifications & Compliance</h2>

        <div className={styles.logos}>
          <FiCheckCircle size={50} title="ISO" />
          <FiAward size={50} title="CE" />
          <FiShield size={50} title="Quality" />
          <FiStar size={50} title="Safety" />
        </div>

      </div>
    </section>
  );
};

export default Certifications;
