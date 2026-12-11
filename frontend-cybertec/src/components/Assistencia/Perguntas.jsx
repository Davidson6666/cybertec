import React from "react";
import { Link } from "react-router-dom";
import styles from "./Perguntas.module.css";

import ExpandMore from "@mui/icons-material/ExpandMore";

import Reveal from "../Reveal/Reveal";
import { SITE } from "../../config/site";

const { address, hours } = SITE;

// Só fatos que o site já afirma em outras páginas: nada de preço, prazo ou garantia.
const perguntas = [
  {
    pergunta: "Onde fica a assistência técnica da Cybertec em Campo Mourão?",
    resposta: `Ficamos na ${address.street}, no ${address.district} de ${address.city}, ${address.state}. Atendemos ${hours[0].label.toLowerCase()}, das ${hours[0].value.replace(" e ", " e das ")}, e ${hours[1].label.toLowerCase()}, das ${hours[1].value}.`,
  },
  {
    pergunta: "Quais serviços de informática vocês fazem?",
    resposta:
      "Reparo de hardware (telas, teclados e placas-mãe), remoção de vírus e instalação de programas, instalação de redes e Wi-Fi, manutenção de impressoras, recarga de tinta e toner, e formatação com backup. Também vendemos peças e produtos de informática.",
  },
  {
    pergunta: "Vocês fazem suporte remoto?",
    resposta:
      "Sim. Boa parte dos problemas de software pode ser resolvida com suporte remoto, sem você precisar sair de casa. O que exige presença física, como troca de peça, a gente resolve na loja ou em visita técnica.",
  },
  {
    pergunta: "A Cybertec atende empresas?",
    resposta:
      "Atendemos. Além do suporte avulso, temos planos mensais de suporte de TI para empresas, cobrados por equipamento, a partir de 5 equipamentos.",
    link: { to: "/planos", texto: "Ver os planos para empresas" },
  },
  {
    pergunta: "Como peço um orçamento?",
    resposta: `Conte o que está acontecendo pelo WhatsApp ${SITE.phoneDisplay} e um técnico responde. Você também pode vir até a loja.`,
  },
  {
    pergunta: "Vocês vendem produtos de informática?",
    resposta:
      "Sim, temos loja de informática com peças, periféricos e acessórios. Os produtos publicados no site são finalizados pelo Mercado Livre.",
    link: { to: "/produtos", texto: "Ver os produtos" },
  },
];

const Perguntas = () => (
  <section className={`container ${styles.secao}`} aria-labelledby="perguntas-titulo">
    {/* as mesmas perguntas, no formato que o Google entende */}
    <script type="application/ld+json">
      {JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: perguntas.map((p) => ({
          "@type": "Question",
          name: p.pergunta,
          acceptedAnswer: { "@type": "Answer", text: p.resposta },
        })),
      })}
    </script>

    <Reveal as="span" className={styles.etiqueta}>
      Dúvidas frequentes
    </Reveal>
    <Reveal as="h2" id="perguntas-titulo" className={styles.titulo} delay={60}>
      Perguntas frequentes sobre a assistência técnica
    </Reveal>

    <ul className={styles.lista}>
      {perguntas.map((p, i) => (
        <Reveal as="li" key={p.pergunta} delay={Math.min(i * 60, 300)}>
          <details className={styles.item}>
            <summary className={styles.pergunta}>
              <span>{p.pergunta}</span>
              <span className={styles.seta} aria-hidden="true">
                <ExpandMore fontSize="inherit" />
              </span>
            </summary>
            <div className={styles.resposta}>
              <p>{p.resposta}</p>
              {p.link && (
                <Link to={p.link.to} viewTransition className={styles.link}>
                  {p.link.texto}
                </Link>
              )}
            </div>
          </details>
        </Reveal>
      ))}
    </ul>
  </section>
);

export default Perguntas;
