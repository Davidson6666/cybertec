import React from "react";
import styles from "./Simulador.module.css";
import useNumeroAnimado from "../../hooks/useNumeroAnimado";
import { formatBRL } from "../../config/site";
import {
  planos,
  MINIMO_EQUIPAMENTOS,
  MAXIMO_SIMULADOR,
} from "../../config/planos";

import Add from "@mui/icons-material/Add";
import Remove from "@mui/icons-material/Remove";
import ArrowOutward from "@mui/icons-material/ArrowOutward";

const limitar = (n) =>
  Math.min(
    MAXIMO_SIMULADOR,
    Math.max(MINIMO_EQUIPAMENTOS, Math.round(n) || MINIMO_EQUIPAMENTOS),
  );

const ValorMensal = ({ valor }) => (
  <>{formatBRL(useNumeroAnimado(valor, { duracao: 600 }))}</>
);

const Simulador = ({ qtd, aoMudar, aoSelecionar }) => {
  const progresso =
    ((qtd - MINIMO_EQUIPAMENTOS) / (MAXIMO_SIMULADOR - MINIMO_EQUIPAMENTOS)) *
    100;

  return (
    <aside className={styles.casca} aria-labelledby="simulador-titulo">
      <div className={styles.nucleo}>
        <h2 id="simulador-titulo" className={styles.titulo}>
          Simule seu investimento
        </h2>
        <p className={styles.sub}>
          Quantos equipamentos a sua empresa tem? Os planos começam em{" "}
          {MINIMO_EQUIPAMENTOS}.
        </p>

        <div className={styles.quantidade}>
          <button
            type="button"
            className={styles.botaoQtd}
            aria-label="Diminuir quantidade"
            onClick={() => aoMudar(limitar(qtd - 1))}
          >
            <Remove />
          </button>
          <div className={styles.numero}>
            <output htmlFor="simulador-faixa" aria-live="polite">
              {qtd}
            </output>
            <span>equipamentos</span>
          </div>
          <button
            type="button"
            className={styles.botaoQtd}
            aria-label="Aumentar quantidade"
            onClick={() => aoMudar(limitar(qtd + 1))}
          >
            <Add />
          </button>
        </div>

        <input
          id="simulador-faixa"
          className={styles.faixa}
          type="range"
          min={MINIMO_EQUIPAMENTOS}
          max={MAXIMO_SIMULADOR}
          value={qtd}
          aria-label="Quantidade de equipamentos"
          style={{ "--p": `${progresso}%` }}
          onChange={(e) => aoMudar(limitar(+e.target.value))}
        />

        <ul className={styles.linhas}>
          {planos.map((plano) => (
            <li key={plano.id}>
              <button
                type="button"
                className={`${styles.linha} ${plano.destaque ? styles.linhaDestaque : ""}`}
                onClick={() => aoSelecionar(plano)}
              >
                <span>
                  <strong>
                    {plano.nome}
                    {plano.destaque && (
                      <span className={styles.tag}>Mais popular</span>
                    )}
                  </strong>
                  <small>{formatBRL(plano.valor)} por equipamento</small>
                </span>
                <span className={styles.total}>
                  <ValorMensal valor={plano.valor * qtd} />
                </span>
                <span className={styles.ir} aria-hidden="true">
                  <ArrowOutward fontSize="inherit" />
                </span>
              </button>
            </li>
          ))}
        </ul>

        <p className={styles.nota}>
          Estimativa mensal, a partir de {MINIMO_EQUIPAMENTOS} equipamentos. O
          valor final é confirmado pela equipe.
        </p>
      </div>
    </aside>
  );
};

export default Simulador;
