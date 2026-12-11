import React, { useState } from "react";
import styles from "./Planos.module.css";

import Button from "@mui/material/Button";
import ArrowDownward from "@mui/icons-material/ArrowDownward";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

import Reveal from "../Reveal/Reveal";
import Simulador from "./Simulador";
import Tecnologias from "./Tecnologias";
import Diferenciais from "./Diferenciais";
import ComoFunciona from "./ComoFunciona";
import Prazos from "./Prazos";
import CartoesPlanos from "./CartoesPlanos";
import ModalDetalhes from "./ModalDetalhes";
import ModalSolicitar from "./ModalSolicitar";
import { whatsappLink } from "../../config/site";
import { planos } from "../../config/planos";

const QTD_INICIAL = 12;

const Planos = () => {
  const [qtd, setQtd] = useState(QTD_INICIAL);
  // `plano` fica guardado mesmo com o modal fechado, para o conteúdo não
  // sumir durante a animação de saída; `abertura` zera o formulário a cada uso
  const [modal, setModal] = useState({
    tipo: null,
    plano: planos[0],
    abertura: 0,
  });

  const abrir = (tipo) => (plano) =>
    setModal((m) => ({ tipo, plano, abertura: m.abertura + 1 }));

  const fechar = (tipo) => () =>
    setModal((m) => (m.tipo === tipo ? { ...m, tipo: null } : m));

  return (
    <>
      <title>Suporte de TI para Empresas em Campo Mourão | Planos | Cybertec Informática</title>
      <meta
        name="description"
        content="Suporte de TI para empresas em Campo Mourão: planos mensais por equipamento, com suporte remoto, antivírus e firewall, backup e segurança aplicada à LGPD."
      />

      <header className={styles.hero}>
        <div className={`container ${styles.heroGrade}`}>
          <div className={styles.heroTexto}>
            <Reveal as="h1" className={styles.heroTitulo}>
              TI que funciona,{" "}
              <span className={styles.destaque}>sem surpresas.</span>
            </Reveal>
            <Reveal as="p" className={styles.heroLede} delay={80}>
              Suporte de TI para empresas em Campo Mourão: suporte técnico,
              manutenção preventiva e segurança por um valor mensal fixo,
              calculado por equipamento.
            </Reveal>
            <Reveal as="div" className={styles.heroAcoes} delay={160}>
              <Button
                variant="contained"
                size="large"
                href="#planos"
                endIcon={<ArrowDownward />}
              >
                Ver planos
              </Button>
              <Button
                variant="outlined"
                size="large"
                href={whatsappLink(
                  "Olá! Gostaria de saber mais sobre os planos de suporte de TI da Cybertec.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<WhatsAppIcon />}
              >
                Falar no WhatsApp
              </Button>
            </Reveal>
          </div>

          <Reveal as="div" delay={200}>
            <Simulador
              qtd={qtd}
              aoMudar={setQtd}
              aoSelecionar={abrir("solicitar")}
            />
          </Reveal>
        </div>
      </header>

      <Tecnologias />
      <Diferenciais />
      <ComoFunciona />
      <Prazos />
      <CartoesPlanos
        aoSelecionar={abrir("solicitar")}
        aoVerDetalhes={abrir("detalhes")}
      />

      <ModalDetalhes
        plano={modal.plano}
        aberto={modal.tipo === "detalhes"}
        aoFechar={fechar("detalhes")}
        aoSelecionar={abrir("solicitar")}
      />
      <ModalSolicitar
        plano={modal.plano}
        aberto={modal.tipo === "solicitar"}
        aoFechar={fechar("solicitar")}
        abertura={modal.abertura}
        qtdInicial={qtd}
      />
    </>
  );
};

export default Planos;
