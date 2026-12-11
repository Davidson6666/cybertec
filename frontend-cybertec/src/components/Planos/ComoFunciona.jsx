import React, { useEffect, useRef, useState } from "react";
import styles from "./Secoes.module.css";
import Reveal from "../Reveal/Reveal";
import CabecalhoSecao from "./CabecalhoSecao";

import ChatBubbleOutlineOutlined from "@mui/icons-material/ChatBubbleOutlineOutlined";
import SearchOutlined from "@mui/icons-material/SearchOutlined";
import TrendingUpOutlined from "@mui/icons-material/TrendingUpOutlined";

const passos = [
  {
    titulo: "Solicitação e briefing",
    texto:
      "Entendemos sua operação, prioridades e o que precisa de estabilidade.",
    Icon: ChatBubbleOutlineOutlined,
  },
  {
    titulo: "Diagnóstico do ambiente",
    texto:
      "Mapeamos redes, equipamentos, usuários e pontos de risco com rapidez.",
    Icon: SearchOutlined,
  },
  {
    titulo: "Gestão e suporte contínuo",
    texto:
      "Monitoração, atendimento ágil e ações preventivas para evitar interrupções.",
    Icon: TrendingUpOutlined,
  },
];

const ComoFunciona = () => {
  const lista = useRef(null);
  // passo que cruza o meio da tela; -1 enquanto a lista ainda não chegou lá
  const [ativo, setAtivo] = useState(-1);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const itens = [...lista.current.querySelectorAll("[data-passo]")];

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            setAtivo(itens.indexOf(entrada.target));
          }
        });
      },
      // faixa fina no meio da viewport: só o passo que cruza o centro conta
      { rootMargin: "-45% 0px -45% 0px" },
    );

    itens.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.como} aria-labelledby="como-titulo">
      <div className={`container ${styles.comoGrade}`}>
        <div className={styles.comoLado}>
          <CabecalhoSecao
            id="como-titulo"
            etiqueta="Como funciona"
            titulo="Um fluxo simples, claro e orientado à operação."
          />
        </div>

        <ol
          ref={lista}
          className={styles.passos}
          style={{ "--progresso": (ativo + 1) / passos.length }}
        >
          <li className={styles.trilho} aria-hidden="true">
            <i />
          </li>
          {passos.map((passo, i) => {
            const Icone = passo.Icon;
            return (
              <Reveal as="li" key={passo.titulo} delay={i * 90} data-passo>
                <div
                  className={`${styles.passo} ${i === ativo ? styles.passoAtivo : ""}`}
                >
                  <span className={styles.passoIcone}>
                    <Icone />
                  </span>
                  <div>
                    <h3>{passo.titulo}</h3>
                    <p>{passo.texto}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default ComoFunciona;
