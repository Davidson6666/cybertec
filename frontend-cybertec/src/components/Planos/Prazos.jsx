import React from "react";
import styles from "./Secoes.module.css";
import Reveal from "../Reveal/Reveal";
import CabecalhoSecao from "./CabecalhoSecao";
import useEntrouNaTela from "../../hooks/useEntrouNaTela";
import useNumeroAnimado from "../../hooks/useNumeroAnimado";
import { acompanharCursor } from "../../utils/cursor";

import BoltOutlined from "@mui/icons-material/BoltOutlined";
import ScheduleOutlined from "@mui/icons-material/ScheduleOutlined";
import BuildOutlined from "@mui/icons-material/BuildOutlined";
import ChatBubbleOutlineOutlined from "@mui/icons-material/ChatBubbleOutlineOutlined";

const prazos = [
  {
    nivel: "Crítico",
    horas: 1,
    Icon: BoltOutlined,
    classe: "prazoCritico",
    texto:
      "Operação parada. Rede ou servidor fora do ar e ninguém consegue trabalhar.",
  },
  {
    nivel: "Alto",
    horas: 4,
    Icon: ScheduleOutlined,
    classe: "prazoAlto",
    texto:
      "Problema grave com alternativa. Um setor sem sistema ou com o e-mail fora do ar.",
  },
  {
    nivel: "Normal",
    horas: 8,
    Icon: BuildOutlined,
    classe: "prazoNormal",
    texto:
      "Rotina do dia a dia. Lentidão, impressora ou configuração de equipamento.",
  },
  {
    nivel: "Baixo",
    horas: 24,
    Icon: ChatBubbleOutlineOutlined,
    classe: "prazoBaixo",
    texto: "Sem urgência. Instalação de programa, dúvida ou ajuste simples.",
  },
];

const Horas = ({ alvo, ativo }) => {
  const valor = useNumeroAnimado(alvo, { ativo, inicio: 0, duracao: 1400 });
  return <>{Math.round(valor)}</>;
};

const Prazos = () => {
  const [ref, entrou] = useEntrouNaTela({ threshold: 0.3 });

  return (
    <section
      className={`container ${styles.secao}`}
      aria-labelledby="prazos-titulo"
    >
      <CabecalhoSecao
        id="prazos-titulo"
        etiqueta="Prazos de atendimento"
        titulo="Cada chamado com o seu prazo."
        texto="O tempo de primeiro atendimento depende da gravidade do problema. Vale para todos os planos."
      />

      <ol ref={ref} className={styles.prazos}>
        {prazos.map((prazo, i) => {
          const Icone = prazo.Icon;
          return (
            <Reveal
              as="li"
              key={prazo.nivel}
              delay={i * 90}
              className={styles.prazoItem}
            >
              <div
                className={`${styles.prazo} ${styles[prazo.classe]}`}
                onPointerMove={acompanharCursor}
              >
                <div className={styles.prazoTopo}>
                  <span className={styles.prazoNivel}>{prazo.nivel}</span>
                  <span className={styles.prazoIcone}>
                    <Icone />
                  </span>
                </div>
                <p className={styles.prazoTempo}>
                  <span className="sr-only">{prazo.horas} horas</span>
                  <span aria-hidden="true">
                    <Horas alvo={prazo.horas} ativo={entrou} />
                    <small>h</small>
                  </span>
                </p>
                <p className={styles.prazoTexto}>{prazo.texto}</p>
              </div>
            </Reveal>
          );
        })}
      </ol>

      <Reveal as="p" className={styles.prazoNota}>
        Prazo de primeiro atendimento, contado a partir da abertura do chamado.
      </Reveal>
    </section>
  );
};

export default Prazos;
