import { useState, useCallback, useEffect } from "react";
import styles from "./Hero.module.scss";
import Navbar from "../Navbar/Navbar";
import Attribution from "../Attribution/Attribution";

import desktopImg1 from "../../assets/images/desktop-image-hero-1.jpg";
import desktopImg2 from "../../assets/images/desktop-image-hero-2.jpg";
import desktopImg3 from "../../assets/images/desktop-image-hero-3.jpg";
import mobileImg1 from "../../assets/images/mobile-image-hero-1.jpg";
import mobileImg2 from "../../assets/images/mobile-image-hero-2.jpg";
import mobileImg3 from "../../assets/images/mobile-image-hero-3.jpg";

import angleLeft from "../../assets/images/icon-angle-left.svg";
import angleRight from "../../assets/images/icon-angle-right.svg";
import arrowIcon from "../../assets/images/icon-arrow.svg";

const slides = [
  {
    desktopImage: desktopImg1,
    mobileImage: mobileImg1,
    title: "Discover innovative ways to decorate",
    text: "We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.",
  },
  {
    desktopImage: desktopImg2,
    mobileImage: mobileImg2,
    title: "We are available all across the globe",
    text: "With stores all over the world, it's easy for you to find furniture for your home or place of business. Locally, we're in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today.",
  },
  {
    desktopImage: desktopImg3,
    mobileImage: mobileImg3,
    title: "Manufactured with the best materials",
    text: "Our modern furniture store provide a high level of quality. Our company has invested in advanced technology to ensure that every product is made as perfect and as consistent as possible. With three decades of experience in this industry, we understand what customers want for their home and office.",
  },
];

function Hero() {
  const [current, setCurrent] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    const handleKeyUp = (e) => {
      if (e.code === "ArrowRight") nextSlide();
      if (e.code === "ArrowLeft") prevSlide();
    };
    document.addEventListener("keyup", handleKeyUp);
    return () => document.removeEventListener("keyup", handleKeyUp);
  }, [nextSlide, prevSlide]);

  return (
    <>
      {/* Slider */}
      <div className={styles.slider}>
        {slides.map((slide, index) => (
          <picture
            key={index}
            className={styles.slide}
            style={{ transform: `translateX(${200 * (current - index)}%)` }}
          >
            <source media="(max-width: 26.5625em)" srcSet={slide.mobileImage} />
            <img src={slide.desktopImage} alt={slide.title} />
          </picture>
        ))}
        <Navbar />
      </div>

      {/* CTA */}
      <div className={styles.cta}>
        <div className={styles.ctaWrapper}>
          {/* Attribution */}
          <Attribution />
          <h1 className={styles.ctaHeader}>{slides[current].title}</h1>
          <p className={styles.ctaText}>{slides[current].text}</p>
          <div className={styles.ctaBtn}>
            <a href="#" className={styles.shopNow}>
              Shop Now
            </a>
            <img className={styles.ctaIcon} src={arrowIcon} alt="Arrow" />
          </div>

          <div className={styles.navigation}>
            <a
              href="#"
              className={styles.navLeft}
              onClick={(e) => {
                e.preventDefault();
                prevSlide();
              }}
            >
              <img className={styles.navIcon} src={angleLeft} alt="Previous" />
            </a>
            <a
              href="#"
              className={styles.navRight}
              onClick={(e) => {
                e.preventDefault();
                nextSlide();
              }}
            >
              <img className={styles.navIcon} src={angleRight} alt="Next" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
