import styles from "../../styles/Pages/solutions.module.css";

const solutions = [
  {
    title: "Solar Mounting Structures",
    desc: "Durable fixed-tilt and tracking structures for secure solar panel installation.",
  },
  {
    title: "BOS Materials",
    desc: "High-quality Balance of System components including connectors, inverters, and mounting accessories.",
  },
  {
    title: "Galvanization Services",
    desc: "Professional galvanization of steel components to ensure long-term corrosion resistance.",
  },
];


const Solutions = () => {
  return (
    <section className={styles.section}>
      <div className="container">

        <h2>Our Solutions</h2>

        <div className={styles.grid}>
          {solutions.map((item, i) => (
            <div key={i} className={styles.card}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Solutions;
