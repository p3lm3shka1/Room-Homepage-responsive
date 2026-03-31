import styles from "./About.module.scss";
import darkImage from "../../assets/images/image-about-dark.jpg";
import lightImage from "../../assets/images/image-about-light.jpg";

function About() {
  return (
    <>
      <div className={styles.imageDark}>
        <img className={styles.img} src={darkImage} alt="Dark furniture" />
      </div>

      <div className={styles.wrapper}>
        <div className={styles.info}>
          <h2 className={styles.heading}>About our furniture</h2>
          <p className={styles.text}>
            Our multifunctional collection blends design and function to suit
            your individual taste. Make each room unique, or pick a cohesive
            theme that best express your interests and what inspires you. Find
            the furniture pieces you need, from traditional to contemporary
            styles or anything in between. Product specialists are available to
            help you create your dream space.
          </p>
        </div>
      </div>

      <div className={styles.imageLight}>
        <img className={styles.img} src={lightImage} alt="Light furniture" />
      </div>
    </>
  );
}

export default About;
