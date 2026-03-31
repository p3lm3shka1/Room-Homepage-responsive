import { useState } from "react";
import styles from "./Navbar.module.scss";
import logo from "../../assets/images/logo.svg";
import hamburger from "../../assets/images/icon-hamburger.svg";
import close from "../../assets/images/icon-close.svg";

const navLinks = ["home", "shop", "about", "contact"];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <nav className={`${styles.navbar} ${menuOpen ? styles.bgToggle : ""}`}>
      <img
        className={styles.hamburger}
        src={menuOpen ? close : hamburger}
        alt="Menu"
        onClick={toggleMenu}
      />
      <img className={styles.logo} src={logo} alt="Room logo" />
      <ul className={`${styles.lists} ${menuOpen ? styles.listsOpen : ""}`}>
        {navLinks.map((link) => (
          <li key={link} className={styles.item}>
            <a href="#" className={styles.link}>
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
