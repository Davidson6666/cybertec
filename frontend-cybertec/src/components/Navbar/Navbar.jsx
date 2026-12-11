import React from "react";
import {
  Link,
  NavLink,
  Outlet,
  ScrollRestoration,
  useLocation,
} from "react-router-dom";
import styles from "./Navbar.module.css";
import WhatsappLogo from "../../image/whatsapp.webp";
import logo from "../../image/logotipo-loja.webp";

import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

import Footer from "../Footer/Footer";
import Categorias from "../Categorias/Categorias";
import { SITE, whatsappLink } from "../../config/site";

const links = [
  { label: "Início", to: "/", end: true },
  { label: "Produtos", to: "/produtos", menu: true },
  { label: "Assistência", to: "/assistencia" },
  { label: "Planos", to: "/planos" },
  { label: "Sobre nós", to: "/sobrenos" },
  { label: "Contato", to: "/contato" },
];

const WHATSAPP_MESSAGE = "Olá! Vim pelo site da Cybertec e gostaria de ajuda.";

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const { pathname } = useLocation();
  const [rolou, setRolou] = React.useState(false);
  // na Home a abertura já traz a chamada de WhatsApp; o botão flutuante só entra
  // depois de rolar. Nas outras páginas ele fica sempre visível.
  const mostrarFab = pathname !== "/" || rolou;
  // endereço oficial da página, sem barra no fim (exceto a Home)
  const urlCanonica =
    SITE.url + (pathname === "/" ? "/" : pathname.replace(/\/$/, ""));

  React.useEffect(() => {
    const atualizar = () => setRolou(window.scrollY > 420);
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    return () => window.removeEventListener("scroll", atualizar);
  }, []);
  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>

      <header className={styles.header}>
        <div className={`container ${styles.bar}`}>
          <Link
            to="/"
            viewTransition
            className={styles.brand}
            aria-label="Cybertec Informática, página inicial"
          >
            <img
              src={logo}
              alt="Cybertec, soluções em informática"
              className={styles.logo}
              width="660"
              height="215"
            />
          </Link>

          <nav className={styles.nav} aria-label="Principal">
            <ul className={styles.list}>
              {links.map((item) => (
                <li
                  key={item.to}
                  className={item.menu ? styles.hasMenu : undefined}
                  data-has-menu={item.menu ? "" : undefined}
                >
                  <NavLink
                    to={item.to}
                    end={item.end}
                    viewTransition
                    className={styles.link}
                  >
                    {item.label}
                    {item.menu && (
                      <ExpandMoreIcon
                        className={styles.chevron}
                        fontSize="small"
                        aria-hidden="true"
                      />
                    )}
                  </NavLink>
                  {item.menu && <Categorias />}
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <Button
              className={styles.cta}
              variant="contained"
              size="large"
              href={whatsappLink(WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<WhatsAppIcon />}
            >
              Falar no WhatsApp
            </Button>
            <IconButton
              className={styles.menuButton}
              aria-label="Abrir menu"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </div>
        </div>
      </header>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={closeDrawer}
        slotProps={{
          paper: {
            sx: {
              width: "min(88vw, 360px)",
              borderTopLeftRadius: "24px",
              borderBottomLeftRadius: "24px",
              padding: "20px",
            },
          },
        }}
      >
        <div className={styles.drawerHead}>
          <span className={styles.drawerTitle}>Menu</span>
          <IconButton aria-label="Fechar menu" onClick={closeDrawer}>
            <CloseIcon />
          </IconButton>
        </div>
        <nav aria-label="Principal (mobile)">
          <ul className={styles.drawerList}>
            {links.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  viewTransition
                  className={styles.drawerLink}
                  onClick={closeDrawer}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <Button
          className={styles.drawerCta}
          variant="contained"
          size="large"
          fullWidth
          href={whatsappLink(WHATSAPP_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          startIcon={<WhatsAppIcon />}
        >
          Falar no WhatsApp
        </Button>
      </Drawer>

      <link rel="canonical" href={urlCanonica} />
      <meta property="og:url" content={urlCanonica} />

      <main id="conteudo" className={styles.page_content} tabIndex={-1}>
        <Outlet />
      </main>

      <Footer />

      <a
        className={`${styles.fab} ${mostrarFab ? styles.fabVisivel : ""}`}
        href={whatsappLink(WHATSAPP_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
      >
        <img src={WhatsappLogo} alt="" width="56" height="56" />
      </a>

      <ScrollRestoration />
    </>
  );
};

export default Navbar;
