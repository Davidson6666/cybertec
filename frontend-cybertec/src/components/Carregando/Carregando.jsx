import React from "react";
import styles from "./Carregando.module.css";
import logo from "../../image/logotipo-loja.webp";

// Mostrada só no primeiro carregamento, enquanto a página da rota é baixada.
const Carregando = () => (
  <div className={styles.tela} role="status" aria-live="polite">
    <img src={logo} alt="" className={styles.logo} />
    <span className={styles.barra} aria-hidden="true" />
    <span className="sr-only">Carregando</span>
  </div>
);

export default Carregando;
