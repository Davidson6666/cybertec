import React from "react";
import styles from "./Contato.module.css";
import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api";

import Button from "@mui/material/Button";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import MailOutline from "@mui/icons-material/MailOutline";
import PlaceOutlined from "@mui/icons-material/PlaceOutlined";
import ScheduleOutlined from "@mui/icons-material/ScheduleOutlined";
import ContentCopy from "@mui/icons-material/ContentCopy";
import Check from "@mui/icons-material/Check";
import ArrowOutward from "@mui/icons-material/ArrowOutward";

import PageHeader from "../PageHeader/PageHeader";
import Reveal from "../Reveal/Reveal";
import { SITE, whatsappLink } from "../../config/site";
import { useLojaStatus } from "../../hooks/useLojaStatus";

const POSICAO = { lat: -24.04405820137969, lng: -52.38087858902509 };
const GOOGLE_KEY = import.meta.env.VITE_GOOGLE_KEY;

// mapa claro e dessaturado, na paleta do site (azul-ardósia), sem os pontos de
// interesse do Google disputando atenção com a loja
const ESTILO_MAPA = [
  { elementType: "geometry", stylers: [{ color: "#eef2f7" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#475569" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#f8fafc" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#dbe4ee" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#bfdbfe" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
];

const MapaGoogle = () => {
  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: GOOGLE_KEY,
  });

  if (loadError) return <MapaAlternativo />;
  if (!isLoaded) return <div className={styles.mapaCarregando} />;

  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "100%" }}
      center={POSICAO}
      zoom={18}
      options={{
        streetViewControl: false,
        mapTypeControl: false,
        styles: ESTILO_MAPA,
      }}
    >
      <Marker position={POSICAO} />
    </GoogleMap>
  );
};

const MapaAlternativo = () => (
  <div className={styles.mapaAlternativo}>
    <PlaceOutlined fontSize="large" />
    <p>
      {SITE.address.street}, {SITE.address.district}
      <br />
      {SITE.address.city} - {SITE.address.state}
    </p>
    <Button
      variant="contained"
      href={SITE.links.maps}
      target="_blank"
      rel="noopener noreferrer"
      endIcon={<ArrowOutward />}
    >
      Abrir no Google Maps
    </Button>
  </div>
);

const Contato = () => {
  const status = useLojaStatus();
  const [copiado, setCopiado] = React.useState(false);

  const copiarNumero = async () => {
    try {
      await navigator.clipboard.writeText(SITE.phoneDisplay);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      setCopiado(false);
    }
  };

  return (
    <>
      <title>Contato e Endereço | Cybertec Informática, Campo Mourão - PR</title>
      <meta
        name="description"
        content="Fale com a Cybertec pelo WhatsApp (44) 99968-8228 ou venha à Rua Araruna, 873-B, Centro, em Campo Mourão. Veja os horários e como chegar."
      />

      <PageHeader
        title="Contato"
      eyebrow="Fale conosco"
        lede="Fale com a gente pelo WhatsApp, por e-mail ou venha até a loja."
      />

      <div className={`container ${styles.layout}`}>
        <div className={styles.cards}>
          <Reveal as="section" className={styles.card} aria-labelledby="c-whatsapp">
            <span className={styles.icone}>
              <WhatsAppIcon />
            </span>
            <div className={styles.cardCorpo}>
              <h2 id="c-whatsapp" className={styles.cardTitulo}>
                WhatsApp
              </h2>
              <p className={styles.cardTexto}>{SITE.phoneDisplay}</p>
              <div className={styles.cardAcoes}>
                <Button
                  variant="contained"
                  size="small"
                  href={whatsappLink("Olá! Vim pelo site da Cybertec e gostaria de ajuda.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir conversa
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={copiarNumero}
                  startIcon={copiado ? <Check /> : <ContentCopy />}
                >
                  {copiado ? "Copiado" : "Copiar número"}
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal as="section" className={styles.card} delay={70} aria-labelledby="c-email">
            <span className={styles.icone}>
              <MailOutline />
            </span>
            <div className={styles.cardCorpo}>
              <h2 id="c-email" className={styles.cardTitulo}>
                E-mail
              </h2>
              <p className={styles.cardTexto}>{SITE.email}</p>
              <div className={styles.cardAcoes}>
                <Button
                  variant="outlined"
                  size="small"
                  href={`mailto:${SITE.email}`}
                >
                  Enviar e-mail
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal as="section" className={styles.card} delay={140} aria-labelledby="c-endereco">
            <span className={styles.icone}>
              <PlaceOutlined />
            </span>
            <div className={styles.cardCorpo}>
              <h2 id="c-endereco" className={styles.cardTitulo}>
                Endereço
              </h2>
              <address className={styles.cardTexto}>
                {SITE.address.street}
                <br />
                {SITE.address.district}, {SITE.address.city} - {SITE.address.state}
                <br />
                CEP {SITE.address.zip}
              </address>
              <div className={styles.cardAcoes}>
                <Button
                  variant="outlined"
                  size="small"
                  href={SITE.links.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Como chegar
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal as="section" className={styles.card} delay={210} aria-labelledby="c-horarios">
            <span className={styles.icone}>
              <ScheduleOutlined />
            </span>
            <div className={styles.cardCorpo}>
              <h2 id="c-horarios" className={styles.cardTitulo}>
                Horários
              </h2>
              <ul className={styles.horarios}>
                {SITE.hours.map((h) => (
                  <li key={h.label}>
                    <strong>{h.label}</strong>
                    <span>{h.value}</span>
                  </li>
                ))}
              </ul>
              <p className={`${styles.status} ${styles[status.estado]}`} role="status">
                <span className={styles.ponto} aria-hidden="true" />
                {status.texto}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal as="div" className={styles.mapa} delay={120}>
          {GOOGLE_KEY ? <MapaGoogle /> : <MapaAlternativo />}
        </Reveal>
      </div>
    </>
  );
};

export default Contato;
