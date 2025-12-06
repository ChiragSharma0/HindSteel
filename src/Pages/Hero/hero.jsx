import styles from "../../styles/Pages/Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>

      <div className={`container ${styles.content}`}>

        {/* LEFT SIDE TEXT */}
        <div className={styles.textBox}>
          <h1>
            Precision Engineered Steel Structures  for 
            <br />
           Solar & Power Projects
          </h1>

          <p>
            Solar mounting structures, BOS materials, transmission poles & galvanizing
            services under one roof.
          </p>

          <div className={styles.buttons}>
            <button className={styles.primaryBtn}>
              Request a Quote
            </button>

            <button className={styles.secondaryBtn}>
              View Projects
            </button>
          </div>
        </div>

        {/* RIGHT SIDE STATS */}
{/* RIGHT SIDE STATS */}
<div className={styles.stats}>
  <div className={styles.card}>
    <h2>500+ MW</h2>
    <p>Supplied</p>
  </div>

  <div className={styles.card}>
    <h2>In-house</h2>
    <p>Galvanizing</p>
  </div>

  <div className={styles.card}>
    <h2>ISO / BIS</h2>
    <p>Compliant</p>
  </div>
</div>


      </div>
    </section>
  );
};

export default Hero;
