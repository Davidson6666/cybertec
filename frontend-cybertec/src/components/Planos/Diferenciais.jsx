import React from "react";
import styles from "./Secoes.module.css";
import Reveal from "../Reveal/Reveal";
import CabecalhoSecao from "./CabecalhoSecao";
import { acompanharCursor } from "../../utils/cursor";

import HeadsetMicOutlined from "@mui/icons-material/HeadsetMicOutlined";
import BoltOutlined from "@mui/icons-material/BoltOutlined";
import VerifiedUserOutlined from "@mui/icons-material/VerifiedUserOutlined";
import VisibilityOutlined from "@mui/icons-material/VisibilityOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

const ambiente = [
  "Inventário de ativos",
  "Rede cabeada e Wi-Fi",
  "Antivírus e firewall",
  "Backup em nuvem",
  "Visitas técnicas",
];

const Diferenciais = () => (
  <section
    className={`container ${styles.secao}`}
    aria-labelledby="diferenciais-titulo"
  >
    <CabecalhoSecao
      id="diferenciais-titulo"
      etiqueta="Diferenciais"
      titulo="Menos urgência, mais operação."
      texto="Chamados ilimitados, prevenção mensal e visitas técnicas incluídas, para que ninguém na equipe pare por causa de TI."
    />

    <div className={styles.bento}>
      <Reveal as="div" className={styles.celulaA}>
        <article className={styles.celula} onPointerMove={acompanharCursor}>
          <span className={styles.aneis} aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className={styles.celulaIcone}>
            <HeadsetMicOutlined />
          </span>
          <WhatsAppIcon className={styles.celulaFundoIcone} aria-hidden="true" />
          <h3>Suporte contínuo</h3>
          <p>
            Atendimento ágil e previsível por WhatsApp e atendimento remoto,
            sem custo adicional por chamado.
          </p>
        </article>
      </Reveal>

      <Reveal as="div" className={styles.celulaB} delay={80}>
        <article className={styles.celula} onPointerMove={acompanharCursor}>
          <span className={styles.celulaIcone}>
            <BoltOutlined />
          </span>
          <h3>Resposta rápida</h3>
          <p>Prioridade e organização desde o primeiro contato.</p>
        </article>
      </Reveal>

      <Reveal as="div" className={styles.celulaC} delay={120}>
        <article className={styles.celula} onPointerMove={acompanharCursor}>
          <span className={styles.celulaIcone}>
            <VerifiedUserOutlined />
          </span>
          <h3>Gestão preventiva</h3>
          <p>Ações para evitar falhas antes que impactem a operação.</p>
        </article>
      </Reveal>

      <Reveal as="div" className={styles.celulaD} delay={160}>
        <article className={styles.celula} onPointerMove={acompanharCursor}>
          <span className={styles.celulaIcone}>
            <VisibilityOutlined />
          </span>
          <h3>Visão do ambiente</h3>
          <p>Controle de ativos, rede e rotina técnica com clareza.</p>
          <ul className={styles.chips}>
            {ambiente.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </Reveal>
    </div>
  </section>
);

export default Diferenciais;
