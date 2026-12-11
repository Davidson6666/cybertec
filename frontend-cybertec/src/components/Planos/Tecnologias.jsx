import React from "react";
import styles from "./Secoes.module.css";
import Reveal from "../Reveal/Reveal";
import { logosTecnologias } from "../../config/logosTecnologias";

const Logo = ({ logo, decorativo }) => (
  <span
    className={styles.logo}
    {...(decorativo
      ? { "aria-hidden": "true" }
      : { role: "img", "aria-label": logo.nome, title: logo.nome })}
  >
    <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
      {logo.caminhos.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  </span>
);

const Tecnologias = () => (
  <section className={styles.tecnologias} aria-labelledby="tecnologias-titulo">
    <Reveal as="p" id="tecnologias-titulo" className={styles.tecnologiasTitulo}>
      Suporte para as ferramentas que a sua equipe já usa
    </Reveal>
    <Reveal as="div" className={styles.marquee} delay={100}>
      <div className={styles.marqueeFaixa}>
        {/* o conjunto se repete 4x e a faixa anda 25%: o laço fecha sem corte */}
        {[0, 1, 2, 3].map((copia) =>
          logosTecnologias.map((logo) => (
            <Logo
              key={`${copia}-${logo.id}`}
              logo={logo}
              decorativo={copia > 0}
            />
          )),
        )}
      </div>
    </Reveal>
  </section>
);

export default Tecnologias;
