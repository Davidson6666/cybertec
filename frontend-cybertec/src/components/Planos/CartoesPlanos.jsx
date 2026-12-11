import React from "react";
import styles from "./CartoesPlanos.module.css";
import Reveal from "../Reveal/Reveal";
import CabecalhoSecao from "./CabecalhoSecao";
import useEntrouNaTela from "../../hooks/useEntrouNaTela";
import useNumeroAnimado from "../../hooks/useNumeroAnimado";
import { acompanharCursor } from "../../utils/cursor";
import { planos, MINIMO_EQUIPAMENTOS } from "../../config/planos";

import Button from "@mui/material/Button";
import ArrowOutward from "@mui/icons-material/ArrowOutward";
import CheckIcon from "@mui/icons-material/Check";
import InfoOutlined from "@mui/icons-material/InfoOutlined";

const Reais = ({ alvo, ativo }) => {
  const valor = useNumeroAnimado(alvo, { ativo, inicio: 0, duracao: 1600 });
  return <>{Math.round(valor)}</>;
};

const CartoesPlanos = ({ aoSelecionar, aoVerDetalhes }) => {
  const [ref, entrou] = useEntrouNaTela({ threshold: 0.2 });

  return (
    <section
      id="planos"
      className={styles.secao}
      aria-labelledby="planos-titulo"
    >
      <div className="container">
        <CabecalhoSecao
          centralizado
          id="planos-titulo"
          titulo="Planos para sua empresa"
          texto="Suporte técnico contínuo, com cobertura que cresce junto com a sua operação."
        />
        <Reveal as="div" className={styles.minimoLinha} delay={160}>
          <p className={styles.minimo}>
            <InfoOutlined fontSize="small" aria-hidden="true" />
            Contratação a partir de {MINIMO_EQUIPAMENTOS} equipamentos
          </p>
        </Reveal>

        <ul ref={ref} className={styles.grid}>
          {planos.map((plano, idx) => {
            const [reais, centavos] = plano.preco.split(",");
            return (
              <Reveal
                as="li"
                key={plano.id}
                delay={idx * 110}
                className={styles.item}
              >
                <article
                  className={`${styles.card} ${plano.destaque ? styles.cardDestaque : ""}`}
                  onMouseMove={acompanharCursor}
                >
                  <div>
                    <div className={styles.top}>
                      <h3 className={styles.nome}>{plano.nome}</h3>
                      {plano.destaque && (
                        <span className={styles.badge}>Mais popular</span>
                      )}
                    </div>

                    <p className={styles.descricao}>{plano.descricao}</p>

                    <p className={styles.preco}>
                      <span className="sr-only">
                        R$ {plano.preco} mensal, por equipamento
                      </span>
                      <span aria-hidden="true" className={styles.precoLinha}>
                        <span className={styles.moeda}>R$</span>
                        <span className={styles.valor}>
                          <Reais alvo={+reais} ativo={entrou} />
                        </span>
                        <span className={styles.centavos}>,{centavos}</span>
                        <span className={styles.periodo}>mensal</span>
                      </span>
                    </p>
                    <p className={styles.legenda}>
                      por equipamento, a partir de {MINIMO_EQUIPAMENTOS}{" "}
                      equipamentos
                    </p>

                    <hr className={styles.divisor} />

                    {plano.featuresTitulo && (
                      <p className={styles.featuresTitulo}>
                        {plano.featuresTitulo}
                      </p>
                    )}
                    <ul className={styles.features}>
                      {plano.features.map((feature) => (
                        <li key={feature} className={styles.feature}>
                          <CheckIcon
                            className={styles.check}
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={styles.acoes}>
                    <Button
                      className={styles.botao}
                      variant="contained"
                      size="large"
                      fullWidth
                      onClick={() => aoSelecionar(plano)}
                      endIcon={<ArrowOutward />}
                    >
                      {plano.destaque
                        ? `Escolher ${plano.nome}`
                        : "Selecionar plano"}
                      {!plano.destaque && (
                        <span className="sr-only"> {plano.nome}</span>
                      )}
                    </Button>
                    <Button
                      className={styles.detalhes}
                      variant="outlined"
                      size="large"
                      fullWidth
                      onClick={() => aoVerDetalhes(plano)}
                    >
                      Ver mais detalhes
                      <span className="sr-only"> do plano {plano.nome}</span>
                    </Button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <Reveal as="p" className={styles.nota}>
          *por equipamento: valores calculados por dispositivo atendido, com
          contratação a partir de {MINIMO_EQUIPAMENTOS} equipamentos. *SLA:
          acordo de nível de serviço, com os prazos de atendimento acima.
        </Reveal>
      </div>
    </section>
  );
};

export default CartoesPlanos;
