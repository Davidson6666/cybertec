import React from "react";
import { Link } from "react-router-dom";
import styles from "./Sobrenos.module.css";

import Button from "@mui/material/Button";
import ArrowForward from "@mui/icons-material/ArrowForward";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import GroupsOutlined from "@mui/icons-material/GroupsOutlined";
import FlagOutlined from "@mui/icons-material/FlagOutlined";
import VisibilityOutlined from "@mui/icons-material/VisibilityOutlined";
import DiamondOutlined from "@mui/icons-material/DiamondOutlined";

import Slides from "./Slides/Slides.jsx";
import PageHeader from "../PageHeader/PageHeader";
import Reveal from "../Reveal/Reveal";
import { whatsappLink } from "../../config/site";

const valores = [
  "Ética",
  "Honestidade",
  "Qualidade",
  "Agilidade",
  "Respeito",
  "Iniciativa",
  "Responsabilidade",
];

const Sobrenos = () => (
  <>
    <title>Sobre a Cybertec | Assistência Técnica e Loja de Informática em Campo Mourão</title>
    <meta
      name="description"
      content="A Cybertec Informática fica na Rua Araruna, no Centro de Campo Mourão, e atende moradores e empresas da região com assistência técnica e produtos de informática."
    />

    <PageHeader
      title="Sobre nós"
      eyebrow="Quem somos"
      lede="Assistência técnica e loja de informática no Centro de Campo Mourão."
    />

    <div className={`container ${styles.layout}`}>
      <Reveal as="div" className={styles.media}>
        <Slides />
      </Reveal>

      <Reveal as="div" className={styles.texto} delay={100}>
        <p>
          A Cybertec Informática fica na Rua Araruna, no Centro de Campo
          Mourão, e atende tanto quem mora na cidade quanto empresas da região
          que precisam manter os computadores funcionando no dia a dia. No
          balcão e nas visitas técnicas, resolvemos o que trava o trabalho de
          alguém: desde o notebook que não liga até a rede Wi-Fi que cai toda
          hora.
        </p>
        <p>
          Trabalhamos com conserto de hardware (telas, teclados, placas-mãe),
          remoção de vírus e instalação de softwares, configuração de redes
          domésticas e empresariais, manutenção e recarga de impressoras, além
          de formatação e backup para quem não pode perder arquivos
          importantes. Também vendemos peças e produtos de informática, para
          quem prefere resolver tudo em um lugar só.
        </p>
        <p>
          Atendemos de segunda a sábado, com uma equipe que acompanha o
          equipamento do diagnóstico até a entrega. Para quem prefere não sair
          de casa, boa parte dos problemas de software a gente resolve com
          suporte remoto.
        </p>

        <div className={styles.acoes}>
          <Button
            variant="contained"
            size="large"
            href={whatsappLink("Olá! Vim pela página Sobre nós da Cybertec.")}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<WhatsAppIcon />}
          >
            Falar no WhatsApp
          </Button>
          <Button
            variant="outlined"
            size="large"
            component={Link}
            to="/assistencia"
            viewTransition
            endIcon={<ArrowForward />}
          >
            Ver serviços
          </Button>
        </div>
      </Reveal>
    </div>

    <section
      className={`container ${styles.essencia}`}
      aria-labelledby="essencia-titulo"
    >
      <Reveal as="h2" id="essencia-titulo" className={styles.essenciaTitulo}>
        Nossa empresa
      </Reveal>

      <div className={styles.blocos}>
        <Reveal as="article" className={`${styles.bloco} ${styles.quem}`}>
          <span className={styles.icone}>
            <GroupsOutlined />
          </span>
          <h3 className={styles.blocoTitulo}>Quem somos</h3>
          <p>
            Somos uma empresa comprometida com a satisfação de nossos clientes.
            Oferecendo sempre o melhor serviço em informática, com rapidez,
            qualidade, garantia e satisfação.
          </p>
        </Reveal>

        <Reveal
          as="article"
          delay={80}
          className={`${styles.bloco} ${styles.missao}`}
        >
          <span className={styles.icone}>
            <FlagOutlined />
          </span>
          <h3 className={styles.blocoTitulo}>Missão</h3>
          <p>
            Proporcionar agilidade e ganho de tempo da vida dos nossos clientes
            ao ajudá-los a tomar a melhor decisão na hora de investir em
            equipamentos ou serviços de informática, promovendo também o
            crescimento pessoal e profissional dos nossos colaboradores.
          </p>
        </Reveal>

        <Reveal
          as="article"
          delay={80}
          className={`${styles.bloco} ${styles.visao}`}
        >
          <span className={styles.icone}>
            <VisibilityOutlined />
          </span>
          <h3 className={styles.blocoTitulo}>Visão</h3>
          <p>
            Ser empresa líder atuante em tecnologia e ser conhecida como uma
            empresa de informática inovadora e atualizada, com excelência na
            qualidade.
          </p>
        </Reveal>

        <Reveal
          as="article"
          delay={160}
          className={`${styles.bloco} ${styles.valores}`}
        >
          <span className={styles.icone}>
            <DiamondOutlined />
          </span>
          <h3 className={styles.blocoTitulo}>Valores</h3>
          <ul className={styles.chips}>
            {valores.map((valor) => (
              <li key={valor}>{valor}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  </>
);

export default Sobrenos;
