import React from "react";
import styles from "./TrabalheConosco.module.css";

import Button from "@mui/material/Button";
import MailOutline from "@mui/icons-material/MailOutline";

import PageHeader from "../PageHeader/PageHeader";
import Reveal from "../Reveal/Reveal";
import { SITE } from "../../config/site";

const areas = ["Técnica", "Atendimento", "Vendas", "Suporte"];

const assunto = "Quero ingressar na Cybertec.";
const mensagem =
  "Olá! Gostaria de mais informações a respeito de como posso trabalhar com a Cybertec Informática. Segue abaixo o meu currículo";

const TrabalheConosco = () => (
  <>
    <title>Trabalhe conosco | Cybertec Informática</title>
    <meta
      name="description"
      content="Envie seu currículo para a Cybertec Informática. Estamos sempre abertos a conhecer profissionais das áreas técnica, de atendimento, de vendas e de suporte."
    />

    <PageHeader
      title="Trabalhe conosco"
      eyebrow="Carreiras"
      lede="Estamos sempre abertos a conhecer novos profissionais."
    />

    <div className={`container-narrow ${styles.conteudo}`}>
      <Reveal as="div" className={styles.texto}>
        <p>
          A Cybertec vende produtos de informática e presta serviços técnicos
          em Campo Mourão. Procuramos pessoas que queiram crescer junto com a
          empresa e trabalhar bem com clientes e colegas.
        </p>
        <h2 className={styles.subtitulo}>Áreas em que recebemos currículos</h2>
        <ul className={styles.areas}>
          {areas.map((area) => (
            <li key={area}>{area}</li>
          ))}
        </ul>
      </Reveal>

      <Reveal as="aside" className={styles.cta} delay={100}>
        <span className={styles.icone}>
          <MailOutline />
        </span>
        <div className={styles.ctaTexto}>
          <h2 className={styles.ctaTitulo}>Envie seu currículo</h2>
          <p>
            Mande por e-mail:{" "}
            <a href={`mailto:${SITE.email}`} className={styles.email}>
              clique aqui
            </a>
          </p>
        </div>
        <Button
          variant="contained"
          size="large"
          href={`mailto:${SITE.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(mensagem)}`}
        >
          Enviar currículo
        </Button>
      </Reveal>
    </div>
  </>
);

export default TrabalheConosco;
