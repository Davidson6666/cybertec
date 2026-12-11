import React from "react";
import styles from "./Cartao.module.css";
import ArrowOutward from "@mui/icons-material/ArrowOutward";
import { formatBRL, produtoUrl } from "../../../config/site";

const Cartao = ({ titulo, preço, id, imagem, status }) => {
  const disponivel = status === "active";

  return (
    <article
      className={`${styles.cartao} ${disponivel ? "" : styles.indisponivel}`}
    >
      <div className={styles.imagem_cartao}>
        <img
          className={styles.imagem}
          src={imagem}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className={styles.corpo}>
        <h3 className={styles.titulo}>
          {disponivel ? (
            <a
              href={produtoUrl(id)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.link}
            >
              {titulo}
              <span className="sr-only"> (abre no Mercado Livre)</span>
            </a>
          ) : (
            titulo
          )}
        </h3>
        <p className={styles.preco}>{formatBRL(preço)}</p>
      </div>

      {disponivel ? (
        <span className={styles.cta} aria-hidden="true">
          <span className={styles.ctaLongo}>Ver no Mercado Livre</span>
          <span className={styles.ctaCurto}>Comprar</span>
          <ArrowOutward fontSize="inherit" />
        </span>
      ) : (
        <span className={styles.badge}>Indisponível</span>
      )}
    </article>
  );
};

export default Cartao;
