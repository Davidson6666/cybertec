import React from "react";
import styles from "./Secoes.module.css";
import Reveal from "../Reveal/Reveal";

const CabecalhoSecao = ({
  id,
  etiqueta,
  titulo,
  texto,
  centralizado = false,
}) => (
  <div
    className={`${styles.cabecalho} ${centralizado ? styles.cabecalhoCentro : ""}`}
  >
    {etiqueta && (
      <Reveal as="span" className={styles.etiqueta}>
        {etiqueta}
      </Reveal>
    )}
    <Reveal as="h2" id={id} className={styles.titulo} delay={60}>
      {titulo}
    </Reveal>
    {texto && (
      <Reveal as="p" className={styles.texto} delay={120}>
        {texto}
      </Reveal>
    )}
  </div>
);

export default CabecalhoSecao;
