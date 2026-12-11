import React from "react";
import { Link, useLocation } from "react-router-dom";
import Button from "@mui/material/Button";
import styles from "./NaoEncontrada.module.css";

import HomeOutlined from "@mui/icons-material/HomeOutlined";
import BuildOutlined from "@mui/icons-material/BuildOutlined";
import StorefrontOutlined from "@mui/icons-material/StorefrontOutlined";
import BusinessCenterOutlined from "@mui/icons-material/BusinessCenterOutlined";
import PlaceOutlined from "@mui/icons-material/PlaceOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ArrowOutward from "@mui/icons-material/ArrowOutward";

import Reveal from "../Reveal/Reveal";
import { whatsappLink } from "../../config/site";

const atalhos = [
  {
    to: "/assistencia",
    titulo: "Assistência técnica",
    texto: "Computadores, redes e impressoras.",
    Icon: BuildOutlined,
  },
  {
    to: "/produtos",
    titulo: "Produtos",
    texto: "Peças e periféricos de informática.",
    Icon: StorefrontOutlined,
  },
  {
    to: "/planos",
    titulo: "Planos para empresas",
    texto: "Suporte de TI com valor mensal fixo.",
    Icon: BusinessCenterOutlined,
  },
  {
    to: "/contato",
    titulo: "Contato e localização",
    texto: "Endereço, horários e telefones.",
    Icon: PlaceOutlined,
  },
];

// o endereço digitado vem codificado (acentos, espaços): mostra legível
const legivel = (caminho) => {
  try {
    return decodeURIComponent(caminho);
  } catch {
    return caminho;
  }
};

const NaoEncontrada = () => {
  const { pathname } = useLocation();

  return (
    <>
      <title>Página não encontrada | Cybertec Informática</title>
      <meta name="robots" content="noindex" />

      <section className={`container ${styles.topo}`} aria-labelledby="erro-titulo">
        <div className={styles.texto}>
          <Reveal as="span" className={styles.etiqueta}>
            Erro 404
          </Reveal>
          <Reveal as="h1" id="erro-titulo" className={styles.titulo} delay={60}>
            Essa página <span className={styles.destaque}>saiu do ar.</span>
          </Reveal>
          <Reveal as="p" className={styles.lede} delay={120}>
            O endereço que você abriu não existe ou foi movido. Mas o resto da
            Cybertec está funcionando: é só escolher por onde seguir.
          </Reveal>
          <Reveal as="div" className={styles.acoes} delay={180}>
            <Button
              variant="contained"
              size="large"
              component={Link}
              to="/"
              viewTransition
              startIcon={<HomeOutlined />}
            >
              Voltar ao início
            </Button>
            <Button
              variant="outlined"
              size="large"
              href={whatsappLink(
                "Olá! Não encontrei uma página do site da Cybertec e gostaria de ajuda.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<WhatsAppIcon />}
            >
              Falar no WhatsApp
            </Button>
          </Reveal>
        </div>

        {/* terminal decorativo: mostra o endereço que a pessoa tentou abrir */}
        <Reveal as="div" className={styles.terminalMoldura} delay={140} aria-hidden="true">
          <div className={styles.terminal}>
            <div className={styles.terminalBarra}>
              <i />
              <i />
              <i />
              <span>cybertec</span>
            </div>
            <div className={styles.terminalCorpo}>
              <p className={styles.linha} style={{ "--l": 0 }}>
                <span className={styles.prompt}>$</span> abrir{" "}
                <span className={styles.caminho}>{legivel(pathname)}</span>
              </p>
              <p className={`${styles.linha} ${styles.erro}`} style={{ "--l": 1 }}>
                erro 404: página não encontrada
              </p>
              <p className={styles.linha} style={{ "--l": 2 }}>
                <span className={styles.prompt}>$</span> sugerir --ajuda
              </p>
              <p className={`${styles.linha} ${styles.dica}`} style={{ "--l": 3 }}>
                escolha um dos caminhos abaixo
                <span className={styles.cursor} />
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className={`container ${styles.atalhosSecao}`} aria-label="Páginas principais">
        <ul className={styles.atalhos}>
          {atalhos.map((atalho, i) => {
            const Icone = atalho.Icon;
            return (
              <Reveal as="li" key={atalho.to} delay={i * 80} className={styles.atalhoItem}>
                <Link to={atalho.to} viewTransition className={styles.atalho}>
                  <span className={styles.atalhoIcone}>
                    <Icone />
                  </span>
                  <span className={styles.atalhoTexto}>
                    <strong>{atalho.titulo}</strong>
                    <small>{atalho.texto}</small>
                  </span>
                  <span className={styles.atalhoSeta} aria-hidden="true">
                    <ArrowOutward fontSize="inherit" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </section>
    </>
  );
};

export default NaoEncontrada;
