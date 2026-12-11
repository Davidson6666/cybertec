import React from "react";
import axios from "axios";
import styles from "./Avaliacoes.module.css";

import Button from "@mui/material/Button";
import Star from "@mui/icons-material/Star";
import ArrowOutward from "@mui/icons-material/ArrowOutward";

import Reveal from "../Reveal/Reveal";
import { API_BASE } from "../../config/api";
import { SITE } from "../../config/site";

// cópias da faixa: ela anda 25% e recomeça, então o laço fecha sem corte
const COPIAS = 4;
// com 5 avaliações a faixa já passa da largura da tela; só completa se vierem menos
const MINIMO_NA_FAIXA = 5;
const SEGUNDOS_POR_CARTAO = 8;

const GoogleG = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <path
      fill="#EA4335"
      d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6z"
    />
    <path
      fill="#FBBC05"
      d="M10.5 28.7c-.5-1.5-.8-3.1-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"
    />
  </svg>
);

const Estrelas = ({ nota, className }) => (
  <span className={`${styles.estrelas} ${className || ""}`} aria-hidden="true">
    {[1, 2, 3, 4, 5].map((n) => (
      <Star
        key={n}
        fontSize="inherit"
        className={n <= Math.round(nota) ? styles.estrelaCheia : styles.estrelaVazia}
      />
    ))}
  </span>
);

const Cartao = ({ avaliacao }) => (
  <figure className={styles.cartao}>
    <div className={styles.cartaoTopo}>
      <Estrelas nota={avaliacao.nota} />
      <GoogleG className={styles.cartaoG} />
    </div>
    <blockquote className={styles.texto}>{avaliacao.texto}</blockquote>
    <figcaption className={styles.autor}>
      <span className={styles.avatar}>
        <span aria-hidden="true">{avaliacao.autor.trim().charAt(0).toUpperCase()}</span>
        {avaliacao.foto && (
          <img
            src={avaliacao.foto}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}
      </span>
      <span className={styles.autorTexto}>
        <strong>{avaliacao.autor}</strong>
        {avaliacao.quando && <small>{avaliacao.quando}</small>}
      </span>
    </figcaption>
  </figure>
);

const formatarNota = (nota) => nota.toFixed(1).replace(".", ",");

const Avaliacoes = () => {
  // null = carregando ou indisponível: nesse caso a seção inteira não aparece
  const [dados, setDados] = React.useState(null);

  React.useEffect(() => {
    const controller = new AbortController();
    axios
      .get(`${API_BASE}/avaliacoes`, { signal: controller.signal })
      .then(({ data }) => {
        if (Array.isArray(data?.avaliacoes) && data.avaliacoes.length > 0) {
          setDados(data);
        }
      })
      .catch((error) => {
        if (!axios.isCancel(error)) console.warn("Avaliações indisponíveis:", error.message);
      });
    return () => controller.abort();
  }, []);

  if (!dados) return null;

  // com poucas avaliações, repete a lista até a faixa ter cartões de sobra
  const base = Array.from(
    { length: Math.max(dados.avaliacoes.length, MINIMO_NA_FAIXA) },
    (_, i) => dados.avaliacoes[i % dados.avaliacoes.length],
  );
  const linkGoogle = dados.url || SITE.links.maps;

  return (
    <section className={styles.secao} aria-labelledby="avaliacoes-titulo">
      <div className={`container ${styles.cabecalho}`}>
        <Reveal as="div" className={styles.cabecalhoTexto}>
          <p className={styles.etiqueta}>
            <GoogleG className={styles.etiquetaG} />
            Avaliações no Google
          </p>
          <h2 id="avaliacoes-titulo" className={styles.titulo}>
            Quem já foi atendido, recomenda
          </h2>
        </Reveal>

        <Reveal as="div" className={styles.resumo} delay={100}>
          {dados.nota && (
            <div className={styles.nota}>
              <span className={styles.notaNumero}>{formatarNota(dados.nota)}</span>
              <div>
                <Estrelas nota={dados.nota} className={styles.notaEstrelas} />
                {dados.total && <small>{dados.total} avaliações</small>}
              </div>
            </div>
          )}
          <Button
            variant="outlined"
            size="large"
            href={linkGoogle}
            target="_blank"
            rel="noopener noreferrer"
            endIcon={<ArrowOutward />}
          >
            Ver todas no Google
          </Button>
        </Reveal>
      </div>

      <Reveal as="div" className={styles.faixa} delay={160}>
        <ul
          className={styles.trilho}
          style={{ "--duracao": `${base.length * SEGUNDOS_POR_CARTAO}s` }}
        >
          {Array.from({ length: COPIAS }, (_, copia) =>
            base.map((avaliacao, i) => (
              <li key={`${copia}-${i}`} aria-hidden={copia > 0 ? "true" : undefined}>
                <Cartao avaliacao={avaliacao} />
              </li>
            )),
          )}
        </ul>
      </Reveal>
    </section>
  );
};

export default Avaliacoes;
