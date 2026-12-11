import React from "react";
import { Link } from "react-router-dom";
import styles from "./Politicas.module.css";

import ArrowOutward from "@mui/icons-material/ArrowOutward";
import ShieldOutlined from "@mui/icons-material/ShieldOutlined";
import PolicyOutlined from "@mui/icons-material/PolicyOutlined";
import SwapHorizOutlined from "@mui/icons-material/SwapHorizOutlined";

import PageHeader from "../PageHeader/PageHeader";
import Reveal from "../Reveal/Reveal";
import { SITE } from "../../config/site";

const politicas = [
  {
    titulo: "Política de privacidade",
    texto:
      "Quais dados coletamos neste site, para que usamos e como exercer seus direitos, conforme a LGPD.",
    to: "/politica-de-privacidade",
    Icon: ShieldOutlined,
  },
  {
    titulo: "Privacidade no Mercado Livre",
    texto:
      "Compras feitas pelo Mercado Livre seguem a política de privacidade da plataforma.",
    href: SITE.links.mlPrivacidade,
    Icon: PolicyOutlined,
  },
  {
    titulo: "Trocas e devoluções",
    texto:
      "Regras de troca e devolução para compras feitas pelo Mercado Livre.",
    href: SITE.links.mlTrocas,
    Icon: SwapHorizOutlined,
  },
];

const Politicas = () => (
  <>
    <title>Políticas | Cybertec Informática</title>
    <meta
      name="description"
      content="Política de privacidade da Cybertec e regras de privacidade, troca e devolução das compras feitas pelo Mercado Livre."
    />

    <PageHeader
      title="Políticas"
      eyebrow="Transparência"
      lede="Como cuidamos dos seus dados e como funcionam trocas e devoluções."
    />

    <section className={`container ${styles.secao}`} aria-label="Políticas">
      <ul className={styles.grade}>
        {politicas.map((politica, i) => {
          const Icone = politica.Icon;
          return (
            <Reveal
              as="li"
              key={politica.titulo}
              delay={i * 90}
              className={styles.item}
            >
              <article className={styles.cartao}>
                <span className={styles.icone}>
                  <Icone />
                </span>
                <h2 className={styles.titulo}>
                  {politica.to ? (
                    <Link
                      to={politica.to}
                      viewTransition
                      className={styles.link}
                    >
                      {politica.titulo}
                    </Link>
                  ) : (
                    <a
                      href={politica.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.link}
                    >
                      {politica.titulo}
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  )}
                </h2>
                <p className={styles.texto}>{politica.texto}</p>
                <span className={styles.seta} aria-hidden="true">
                  <ArrowOutward fontSize="inherit" />
                </span>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </section>
  </>
);

export default Politicas;
