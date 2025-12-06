import styles from "../../styles/Pages/choice.module.css";

const WhyChooseUs = () => {
  return (
    <section className={styles.section}>
      <div className="container">

        <div className={styles.wrapper}>

          {/* LEFT */}
          <div className={styles.left}>
            <h2>Why Choose Hind Steel?</h2>

            <ul>
              <li>20+ years of industrial manufacturing expertise</li>
              <li>ISO certified fabrication plants</li>
              <li>Precision galvanizing process for long life</li>
              <li>Proven performance in 500+ MW installations</li>
              <li>On-time project delivery nationwide</li>
            </ul>
          </div>

          {/* RIGHT STATS */}
          <div className={styles.stats}>
            <div className={styles.stat}>
              <h3>500+</h3>
              <p>MW Solar Capacity Installed</p>
            </div>

            <div className={styles.stat}>
              <h3>20+</h3>
              <p>Years Of Experience</p>
            </div>

            <div className={styles.stat}>
              <h3>100+</h3>
              <p>Projects Completed</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
