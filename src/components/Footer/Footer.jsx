import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";

const year = new Date().getFullYear();

const footerLinks = [
  { title: "Home", path: "/" },
  { title: "Movies", path: "/movies" },
  { title: "Manage", path: "/crud" },
  { title: "About", path: "/about" },
];

const Footer = () => {
  return (
    <footer className={styles.footerCont}>
      <div className={styles.footerInner}>
        <h3 className={styles.brand}>
          <Link href="/">Kinodoom</Link>
        </h3>
        <nav className={styles.footerNav}>
          {footerLinks.map((link) => (
            <Link key={link.path} href={link.path}>
              {link.title}
            </Link>
          ))}
        </nav>
        <p className={styles.copy}>©Kinodoom | {year} All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
