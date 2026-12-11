import React from "react";
import Button from "@mui/material/Button";
import styles from "./PaginaErro.module.css";
import logo from "../../image/logotipo-loja.webp";

// Tela de último recurso: aparece quando algo quebra na renderização, fora do
// layout normal do site (por isso links comuns, sem o roteador).
const Erro = () => (
  <main className={`container ${styles.wrap} ${styles.standalone}`}>
    <title>Algo deu errado | Cybertec Informática</title>
    <a href="/" aria-label="Cybertec, página inicial">
      <img src={logo} alt="Cybertec, soluções em informática" className={styles.logo} />
    </a>
    <h1 className={styles.title}>Algo deu errado</h1>
    <p className={styles.text}>
      Não foi possível carregar esta página. Tente recarregar ou volte para o
      início.
    </p>
    <div className={styles.actions}>
      <Button variant="contained" size="large" onClick={() => window.location.reload()}>
        Recarregar
      </Button>
      <Button variant="outlined" size="large" href="/">
        Voltar ao início
      </Button>
    </div>
  </main>
);

export default Erro;
