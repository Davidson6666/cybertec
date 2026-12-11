import React from "react";
import styles from "./PageHeader.module.css";
import Reveal from "../Reveal/Reveal";

const PageHeader = ({ title, lede, top, eyebrow, children }) => (
  <header className={styles.header}>
    <div className={`container ${styles.inner}`}>
      {top}
      {eyebrow && (
        <Reveal as="span" className={styles.eyebrow}>
          {eyebrow}
        </Reveal>
      )}
      <Reveal as="h1" className={styles.title}>
        {title}
      </Reveal>
      {lede && (
        <Reveal as="p" className={styles.lede} delay={80}>
          {lede}
        </Reveal>
      )}
      {children}
    </div>
  </header>
);

export default PageHeader;
