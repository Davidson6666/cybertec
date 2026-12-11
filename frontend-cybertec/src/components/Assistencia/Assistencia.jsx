import React from "react";
import { Link } from "react-router-dom";
import styles from "./Assistencia.module.css";
import ArrowOutward from "@mui/icons-material/ArrowOutward";

import Perguntas from "./Perguntas";
import PageHeader from "../PageHeader/PageHeader";
import Reveal from "../Reveal/Reveal";
import { servicos } from "../../config/servicos";

const Assistencia = () => (
  <>
    <title>Assistência Técnica em Informática em Campo Mourão | Cybertec Informática</title>
    <meta
      name="description"
      content="Conserto de computadores e notebooks, formatação e backup, instalação de redes, manutenção de impressoras e recarga de toner em Campo Mourão. Peça orçamento."
    />

    <PageHeader
      title="Assistência técnica"
      eyebrow="Serviços"
      lede="Serviços para computadores, notebooks, redes e impressoras em Campo Mourão, para uso doméstico, profissional e empresarial."
    />

    <section className={`container ${styles.section}`} aria-label="Serviços">
      <ul className={styles.grid}>
        {servicos.map((servico, i) => {
          const Icone = servico.Icone;
          return (
          <Reveal
            as="li"
            key={servico.id}
            delay={Math.min(i * 70, 350)}
            className={styles.item}
          >
            <article className={styles.card}>
              <span className={styles.icon}>
                <Icone aria-hidden="true" />
              </span>
              <h2 className={styles.cardTitle}>
                <Link
                  to={`/assistencia/${servico.id}`}
                  viewTransition
                  className={styles.cardLink}
                >
                  {servico.nome}
                </Link>
              </h2>
              <p className={styles.cardText}>{servico.resumo}</p>
              <span className={styles.more} aria-hidden="true">
                Saiba mais
                <span className={styles.arrow}>
                  <ArrowOutward fontSize="inherit" />
                </span>
              </span>
            </article>
          </Reveal>
          );
        })}
      </ul>
    </section>

    <Perguntas />
  </>
);

export default Assistencia;
