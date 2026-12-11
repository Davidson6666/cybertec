import React, { useEffect, useRef, useState } from "react";
import styles from "./Reveal.module.css";

/**
 * Faz o filho aparecer com fade + slide-up quando entra na viewport.
 * Revela uma única vez (não "replay" ao rolar pra cima e pra baixo).
 */
const Reveal = ({ children, as = "div", delay = 0, className = "", ...rest }) => {
  const Component = as;
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={ref}
      className={`${styles.reveal} ${visible ? styles.visible : ""} ${className}`.trim()}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Reveal;
