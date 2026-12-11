import React from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import styles from "./AssistenciaEsp.module.css";

import Button from "@mui/material/Button";
import ArrowBack from "@mui/icons-material/ArrowBack";
import Check from "@mui/icons-material/Check";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";

import PageHeader from "../PageHeader/PageHeader";
import Reveal from "../Reveal/Reveal";
import NaoEncontrada from "../PaginaErro/NaoEncontrada";
import { SITE, whatsappLink } from "../../config/site";
import {
  servicos,
  servicoPorId,
  servicoPorIdAntigo,
} from "../../config/servicos";

const AssistenciaEsp = () => {
  const { id } = useParams();
  const servico = servicoPorId(id);

  if (!servico) {
    // links antigos (ex.: /assistencia/Formatação_e_Backup) seguem funcionando
    const antigo = servicoPorIdAntigo(id);
    if (antigo) return <Navigate to={`/assistencia/${antigo.id}`} replace />;
    return <NaoEncontrada />;
  }

  const outros = servicos.filter((s) => s.id !== servico.id);

  return (
    <>
      <title>{servico.tituloSeo}</title>
      <meta name="description" content={servico.descricaoSeo} />
      {/* dados do serviço para o Google (busca local) */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: servico.nome,
          description: servico.intro,
          areaServed: `${SITE.address.city}, ${SITE.address.state}`,
          url: `${SITE.url}/assistencia/${servico.id}`,
          provider: {
            "@type": "ComputerStore",
            name: SITE.name,
            url: SITE.url,
            telephone: `+${SITE.whatsapp}`,
            address: {
              "@type": "PostalAddress",
              streetAddress: SITE.address.street,
              addressLocality: SITE.address.city,
              addressRegion: SITE.address.state,
              postalCode: SITE.address.zip,
              addressCountry: "BR",
            },
          },
        })}
      </script>

      <PageHeader
        title={servico.nome}
        lede={servico.intro}
        top={
          <Link to="/assistencia" viewTransition className={styles.back}>
            <ArrowBack fontSize="inherit" />
            Todos os serviços
          </Link>
        }
      />

      <div className={`container ${styles.layout}`}>
        <Reveal as="section" className={styles.content} aria-labelledby="inclui">
          <h2 id="inclui" className={styles.heading}>
            O que está incluído
          </h2>
          <ul className={styles.checklist}>
            {servico.itens.map((item) => (
              <li key={item}>
                <span className={styles.check} aria-hidden="true">
                  <Check fontSize="inherit" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          {servico.atende && (
            <p className={styles.atende}>
              <strong>Atendemos:</strong> {servico.atende}
            </p>
          )}
        </Reveal>

        <Reveal as="aside" className={styles.aside} delay={100}>
          <div className={styles.panel}>
            {servico.fotoDetalhe ? (
              <img
                src={servico.fotoDetalhe}
                alt=""
                className={styles.media}
              />
            ) : (
              <div className={styles.iconPanel} aria-hidden="true">
                <servico.Icone />
              </div>
            )}
            <div className={styles.panelBody}>
              <h2 className={styles.panelTitle}>Peça um orçamento</h2>
              <p className={styles.panelText}>
                Conte o que está acontecendo e um técnico responde pelo
                WhatsApp.
              </p>
              <Button
                variant="contained"
                size="large"
                fullWidth
                href={whatsappLink(servico.mensagem)}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<WhatsAppIcon />}
              >
                Falar no WhatsApp
              </Button>
              <p className={styles.hours}>
                {SITE.hours[0].label}: {SITE.hours[0].value}
                <br />
                {SITE.hours[1].label}: {SITE.hours[1].value}
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <section className={`container ${styles.more}`} aria-labelledby="outros">
        <h2 id="outros" className={styles.moreTitle}>
          Outros serviços
        </h2>
        <ul className={styles.pills}>
          {outros.map((s) => (
            <li key={s.id}>
              <Link
                to={`/assistencia/${s.id}`}
                viewTransition
                className={styles.pill}
              >
                <span className={styles.pillIcon}>
                  <s.Icone aria-hidden="true" />
                </span>
                {s.nome}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

export default AssistenciaEsp;
