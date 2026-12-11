import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Footer.module.css";

import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import StorefrontIcon from "@mui/icons-material/Storefront";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ArrowOutward from "@mui/icons-material/ArrowOutward";
import Button from "@mui/material/Button";

import logo from "../../image/logotipo-loja.webp";
import Reveal from "../Reveal/Reveal";

import { SITE, whatsappLink } from "../../config/site";
import { servicos } from "../../config/servicos";

const navegacao = [
  { label: "Início", to: "/" },
  { label: "Produtos", to: "/produtos" },
  { label: "Assistência", to: "/assistencia" },
  { label: "Planos", to: "/planos" },
  { label: "Sobre nós", to: "/sobrenos" },
  { label: "Contato", to: "/contato" },
];

const redes = [
  { label: "Facebook", href: SITE.links.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: SITE.links.instagram, Icon: InstagramIcon },
  {
    label: "Nossa loja no Mercado Livre",
    href: SITE.links.mercadoLivre,
    Icon: StorefrontIcon,
  },
];

// Faixa de chamada que flutua sobre o topo do rodapé, só nas páginas em que
// faz sentido convidar o visitante a conversar (a Home já tem as dela)
const chamadas = {
  padrao: {
    titulo: "Seu computador, rede ou impressora com problema?",
    texto: "Conte o que está acontecendo e um técnico responde pelo WhatsApp.",
    mensagem: "Olá! Vim pelo site da Cybertec e gostaria de ajuda.",
  },
  "/produtos": {
    titulo: "Não achou o que procurava?",
    texto: "Chame a gente no WhatsApp e ajudamos a encontrar o produto certo.",
    mensagem: "Olá! Procuro um produto de informática e não achei no site.",
  },
  "/planos": {
    titulo: "Pare de apagar incêndios. Comece a prevenir.",
    texto: "Conte como é a sua operação hoje e indicamos o plano certo.",
    mensagem:
      "Olá! Gostaria de solicitar um diagnóstico do ambiente de TI da minha empresa.",
  },
};

const legivel = (texto) => {
  try {
    return decodeURIComponent(texto);
  } catch {
    return texto;
  }
};

const escolherChamada = (pathname) => {
  const caminho = pathname.replace(/\/$/, "");
  if (caminho === "/assistencia" || caminho === "/sobrenos") {
    return chamadas.padrao;
  }
  // só em páginas de serviço que existem: numa 404 a faixa repetiria o WhatsApp
  if (caminho.startsWith("/assistencia/")) {
    const id = legivel(caminho.slice("/assistencia/".length));
    const existe = servicos.some((s) => s.id === id || s.idAntigo === id);
    return existe ? chamadas.padrao : null;
  }
  return chamadas[caminho] || null;
};

const Footer = () => {
  const { address } = SITE;
  const { pathname } = useLocation();
  const chamada = escolherChamada(pathname);

  return (
    <footer className={`${styles.footer} ${chamada ? styles.comChamada : ""}`}>
      {chamada && (
        <div className="container">
          <Reveal as="section" className={styles.chamada} aria-labelledby="chamada-titulo">
            <div className={styles.chamadaTexto}>
              <h2 id="chamada-titulo" className={styles.chamadaTitulo}>
                {chamada.titulo}
              </h2>
              <p>{chamada.texto}</p>
            </div>
            <Button
              className={styles.chamadaBotao}
              variant="contained"
              size="large"
              href={whatsappLink(chamada.mensagem)}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<WhatsAppIcon />}
              endIcon={
                <span className={styles.chamadaSeta}>
                  <ArrowOutward fontSize="inherit" />
                </span>
              }
            >
              Falar no WhatsApp
            </Button>
          </Reveal>
        </div>
      )}

      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <span className={styles.logoChip}>
            <img
              src={logo}
              alt={SITE.name}
              className={styles.logo}
              width="660"
              height="210"
            />
          </span>
          <p className={styles.brandText}>
            Assistência técnica e produtos de informática em {address.city},{" "}
            {address.state}.
          </p>
          <ul className={styles.social}>
            {redes.map((rede) => {
              const Icone = rede.Icon;
              return (
                <li key={rede.label}>
                  <a
                    href={rede.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={rede.label}
                    className={styles.socialLink}
                  >
                    <Icone fontSize="small" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Navegação do rodapé">
          <h2 className={styles.heading}>Navegação</h2>
          <ul className={styles.list}>
            {navegacao.map((item) => (
              <li key={item.to}>
                <Link to={item.to} viewTransition className={styles.link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Serviços">
          <h2 className={styles.heading}>Serviços</h2>
          <ul className={styles.list}>
            {servicos.map((servico) => (
              <li key={servico.id}>
                <Link
                  to={`/assistencia/${servico.id}`}
                  viewTransition
                  className={styles.link}
                >
                  {servico.nome}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={styles.heading}>Atendimento</h2>
          <address className={styles.address}>
            <a
              href={SITE.links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              {address.street}
              <br />
              {address.district}, {address.city} - {address.state}
            </a>
            <ul className={styles.hours}>
              {SITE.hours.map((h) => (
                <li key={h.label}>
                  <span>{h.label}</span>
                  <span>{h.value}</span>
                </li>
              ))}
            </ul>
            <a
              href={whatsappLink("Olá! Gostaria de falar com a Cybertec.")}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              WhatsApp {SITE.phoneDisplay}
            </a>
            <a href={`mailto:${SITE.email}`} className={styles.link}>
              {SITE.email}
            </a>
          </address>
        </div>
      </div>

      <div className={styles.legalWrap}>
        <div className={`container ${styles.legal}`}>
          <p>
            © {new Date().getFullYear()} {SITE.name}. CNPJ {SITE.cnpj}.
          </p>
          <ul className={styles.legalLinks}>
            <li>
              <Link to="/trabalheconosco" viewTransition>
                Trabalhe conosco
              </Link>
            </li>
            <li>
              <Link to="/politicas" viewTransition>
                Políticas
              </Link>
            </li>
            <li>
              <Link to="/politica-de-privacidade" viewTransition>
                Política de Privacidade
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
