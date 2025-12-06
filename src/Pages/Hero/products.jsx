import styles from "../../styles/Pages/products.module.css";

import p1 from "../../assets/products/p1.png";
import p2 from "../../assets/products/p2.png";
import p3 from "../../assets/products/p3.png";
import p4 from "../../assets/products/p4.png";

const products = [
  {
    name: "Ground Mount Structure",
    img: "https://cpimg.tistatic.com/06936710/b/4/Rectangular-Solar-Panel-Mounting-Structure.jpg",
    desc: "Fixed-tilt ground mounting systems engineered for long-term strength and stability.",
  },
  {
    name: "Rooftop Mount Structure",
    img: "https://bridgewaypower.in/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fte1yrrjq%2Fproduction%2Fa87cb037773de33b012442f60dd52040b84fcf98-662x382.jpg%3Fw%3D662%26auto%3Dformat&w=3840&q=75",
    desc: "Lightweight rooftop mounting solutions designed for commercial and industrial applications.",
  },
  {
    name: "Pile Foundation System",
    img: "https://image.made-in-china.com/202f0j00cpgqTrJyYCuQ/Solar-Energy-System-Durable-Ground-Concrete-Single-Pile-Foundation-Support.webp",
    desc: "High-load ground-driven piling systems for rapid and secure solar installations.",
  },
  {
    name: "Custom Fabrication Parts",
    img: "https://i.ytimg.com/vi/Az87Q0JedG4/maxresdefault.jpg",
    desc: "Precision-fabricated steel components with hot-dip galvanizing for maximum durability.",
  },
];

const Products = () => {
  return (
    <section className={styles.section}>
      <div className="container">

        <h2 className={styles.title}>Our Products</h2>

        <div className={styles.grid}>
          {products.map((item, i) => (
            <div key={i} className={styles.card}>
              <img src={item.img} alt={item.name} />

              <div className={styles.cardContent}>
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.btn}>
          <button>View All Products</button>
        </div>

      </div>
    </section>
  );
};

export default Products;
