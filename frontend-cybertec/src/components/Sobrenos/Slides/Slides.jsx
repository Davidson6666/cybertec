import React from "react";
import style from "./Slides.module.css";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/splide/dist/css/splide.min.css";

import fachada from "../../../image/fachada3.webp";
import itens from "../../../image/itens.webp";
import pc2 from "../../../image/pc2.webp";
import pc3 from "../../../image/pc3.webp";

const fotos = [
  { src: fachada, alt: "Fachada da Cybertec na Rua Araruna, em Campo Mourão" },
  { src: itens, alt: "Prateleiras da loja com gabinetes, fontes e periféricos" },
  { src: pc2, alt: "Computador montado com placa-mãe ASUS e cooler Intel" },
  { src: pc3, alt: "Computador montado com fonte Gamemax e SSD Gigabyte" },
];

const Slides = () => (
  <div className={style.frame}>
    <Splide
      aria-label="Fotos da loja e da bancada"
      options={{
        type: "fade",
        arrows: false,
        pagination: false,
        autoplay: true,
        rewind: true,
        interval: 3500,
        speed: 900,
        drag: false,
        wheel: false,
        pauseOnHover: true,
      }}
    >
      {fotos.map((foto) => (
        <SplideSlide key={foto.src}>
          <img src={foto.src} alt={foto.alt} className={style.imagem_slide} />
        </SplideSlide>
      ))}
    </Splide>
  </div>
);

export default Slides;
