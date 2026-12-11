import React from "react";
import styles from "./Modais.module.css";
import Modal from "./Modal";
import { MINIMO_EQUIPAMENTOS } from "../../config/planos";

import Button from "@mui/material/Button";
import ArrowOutward from "@mui/icons-material/ArrowOutward";
import CheckIcon from "@mui/icons-material/Check";

const ModalDetalhes = ({ plano, aberto, aoFechar, aoSelecionar }) => {
  // "Tudo do Essencial +" vira o primeiro item da lista de inclusos
  const itens = (
    plano.featuresTitulo
      ? [plano.featuresTitulo.replace(/\s*\+$/, "")]
      : []
  ).concat(plano.features);

  return (
    <Modal aberto={aberto} aoFechar={aoFechar} titulo="detalhes-titulo">
      <p className={styles.kicker}>
        {plano.destaque ? "Plano mais popular" : "Plano"}
      </p>
      <h2 id="detalhes-titulo" className={styles.titulo}>
        {plano.nome}
      </h2>
      <p className={styles.preco}>
        <strong>R$ {plano.preco}</strong> por mês, por equipamento (a partir de{" "}
        {MINIMO_EQUIPAMENTOS} equipamentos)
      </p>

      <h3 className={styles.rotulo}>Sobre este plano</h3>
      <p className={styles.texto}>{plano.detalhes}</p>

      <h3 className={styles.rotulo}>O que está incluso</h3>
      <ul className={styles.inclusos}>
        {itens.map((item) => (
          <li key={item}>
            <span className={styles.check}>
              <CheckIcon fontSize="inherit" aria-hidden="true" />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <p className={styles.nota}>
        *por equipamento: valores calculados por dispositivo atendido.
      </p>

      <div className={styles.acoes}>
        <Button variant="outlined" size="large" onClick={aoFechar}>
          Fechar
        </Button>
        <Button
          variant="contained"
          size="large"
          onClick={() => aoSelecionar(plano)}
          endIcon={<ArrowOutward />}
        >
          Selecionar plano
        </Button>
      </div>
    </Modal>
  );
};

export default ModalDetalhes;
