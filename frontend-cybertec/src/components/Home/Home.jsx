import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import styles from "./Home.module.css";

import Button from "@mui/material/Button";
import ArrowOutward from "@mui/icons-material/ArrowOutward";
import ArrowForward from "@mui/icons-material/ArrowForward";
import PlaceOutlined from "@mui/icons-material/PlaceOutlined";
import ArrowDownward from "@mui/icons-material/ArrowDownward";
import PowerOffOutlined from "@mui/icons-material/PowerOffOutlined";
import LockOpenOutlined from "@mui/icons-material/LockOpenOutlined";
import StorageOutlined from "@mui/icons-material/StorageOutlined";

import fachada from "../../image/fachada3.webp";
import fachada800 from "../../image/fachada3-800.webp";
import interior from "../../image/pc3.webp";
import interior320 from "../../image/pc3-320.webp";
import prateleiras from "../../image/itens.webp";

import Cartao from "../Produtos/Cartão/Cartao";
import Reveal from "../Reveal/Reveal";
import Avaliacoes from "../Avaliacoes/Avaliacoes";
import { API_BASE } from "../../config/api";
import { SITE, whatsappLink } from "../../config/site";
import { servicos } from "../../config/servicos";
import { planos, MINIMO_EQUIPAMENTOS } from "../../config/planos";
import { categoriasProdutos } from "../../config/categorias";

const QUANTIDADE_HOME = 8;

const tituloPalavras = [
  { texto: "Sua" },
  { texto: "empresa" },
  { texto: "não" },
  { texto: "tem" },
  { texto: "plano", destaque: true },
  { texto: "de", destaque: true },
  { texto: "TI?", destaque: true },
];

const apostas = [
  { texto: "Apostando que nada vai parar de funcionar", Icon: PowerOffOutlined },
  { texto: "Que ninguém vai invadir", Icon: LockOpenOutlined },
  { texto: "Que os dados não vão sumir", Icon: StorageOutlined },
];

// grupo do site (Mouses, Teclados...) a que a categoria do Mercado Livre pertence
const grupoDe = (categoria) =>
  Object.keys(categoriasProdutos).find((nome) =>
    categoriasProdutos[nome].includes(categoria),
  ) || categoria;

// Um produto de cada grupo por rodada, para a vitrine não ficar repetitiva
// (ordenar só por preço enche a Home com o mesmo tipo de item)
const variados = (lista, quantidade) => {
  const grupos = new Map();
  lista.forEach((p) => {
    const grupo = grupoDe(p.category);
    if (!grupos.has(grupo)) grupos.set(grupo, []);
    grupos.get(grupo).push(p);
  });

  const escolhidos = [];
  for (let rodada = 0; escolhidos.length < quantidade; rodada++) {
    const antes = escolhidos.length;
    for (const grupo of grupos.values()) {
      if (grupo[rodada] && escolhidos.length < quantidade) {
        escolhidos.push(grupo[rodada]);
      }
    }
    if (escolhidos.length === antes) break;
  }
  return escolhidos.sort((a, b) => a.price - b.price);
};

const Home = () => {
  const destaques = servicos.slice(0, 3);
  const outros = servicos.slice(3);

  // null = carregando, [] = vazio ou erro, [...] = produtos
  const [produtos, setProdutos] = React.useState(null);

  React.useEffect(() => {
    const controller = new AbortController();
    axios
      .get(`${API_BASE}/all`, { signal: controller.signal })
      .then(({ data }) => setProdutos(Array.isArray(data) ? data : []))
      .catch((error) => {
        if (axios.isCancel(error)) return;
        console.error("Erro na chamada de produtos: ", error);
        setProdutos([]);
      });
    return () => controller.abort();
  }, []);

  const disponiveis = Array.isArray(produtos)
    ? variados(
        produtos
          .filter((p) => p.status === "active" && p.quantidade > 0)
          .sort((a, b) => a.price - b.price),
        QUANTIDADE_HOME,
      )
    : [];

  return (
    <>
      <title>Assistência Técnica de Computadores em Campo Mourão | Cybertec Informática</title>
      <meta
        name="description"
        content="Assistência técnica em Campo Mourão: conserto de computador e notebook, formatação, redes, impressoras e suporte de TI para empresas. Loja de informática."
      />

      {/* ABERTURA: primeira coisa que o visitante vê */}
      <div className={styles.abertura}>
        <section
          className={`container ${styles.apostaGrid}`}
          aria-labelledby="aposta-titulo"
        >
          <h1 id="aposta-titulo" className={styles.apostaTitulo}>
            {tituloPalavras.map((palavra, i) => (
              <React.Fragment key={palavra.texto}>
                <span className={styles.palavra}>
                  <span
                    className={`${styles.palavraInterna} ${palavra.destaque ? styles.palavraDestaque : ""}`}
                    style={{ "--i": i }}
                  >
                    {palavra.texto}
                  </span>
                </span>{" "}
              </React.Fragment>
            ))}
          </h1>

          <div className={styles.apostaMeio}>
            <p
              className={`${styles.apostaPergunta} ${styles.entrar}`}
              style={{ "--d": "380ms" }}
            >
              Você acha que está economizando ou apostando nos riscos?
            </p>

            <div
              className={`${styles.moldura} ${styles.entrar}`}
              style={{ "--d": "440ms" }}
            >
              <ul className={styles.apostas}>
                {apostas.map((aposta, i) => {
                  const Icone = aposta.Icon;
                  return (
                    <li
                      key={aposta.texto}
                      className={styles.apostaItem}
                      style={{ "--i": i }}
                    >
                      <span className={styles.apostaIcone}>
                        <Icone />
                      </span>
                      {aposta.texto}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <p
            className={`${styles.apostaFecho} ${styles.entrar}`}
            style={{ "--d": "1000ms" }}
          >
            É uma aposta com probabilidade crescente de perda, e quando perde,{" "}
            <span className={styles.apostaDestaque}>perde tudo</span>.
          </p>

          <div
            className={`${styles.apostaAcoes} ${styles.entrar}`}
            style={{ "--d": "1250ms" }}
          >
            <Button
              className={styles.apostaBotao}
              variant="contained"
              size="large"
              href={whatsappLink("Olá! Gostaria de agendar um diagnóstico gratuito.")}
              target="_blank"
              rel="noopener noreferrer"
              endIcon={
                <span className={styles.botaoSeta}>
                  <ArrowOutward fontSize="inherit" />
                </span>
              }
            >
              Agende um diagnóstico gratuito
            </Button>
            <a href="#assistencia" className={styles.apostaLink}>
              Assistência técnica em Campo Mourão
              <ArrowDownward fontSize="inherit" />
            </a>
          </div>
        </section>
      </div>

      {/* HERO */}
      <section className={styles.hero} id="assistencia">
        <div className={`container ${styles.heroGrid}`}>
          <div className={styles.heroText}>
            <Reveal as="h2" className={styles.heroTitle}>
              Assistência técnica em Campo Mourão
            </Reveal>
            <Reveal as="p" className={styles.heroLede} delay={80}>
              Conserto de computadores e notebooks, redes, impressoras, suporte
              para empresas e loja de produtos de informática.
            </Reveal>
            <Reveal as="div" className={styles.heroActions} delay={160}>
              <Button
                variant="contained"
                size="large"
                component={Link}
                to="/assistencia"
                viewTransition
                endIcon={<ArrowForward />}
              >
                Ver serviços
              </Button>
              <Button
                variant="outlined"
                size="large"
                component={Link}
                to="/produtos"
                viewTransition
                endIcon={<ArrowForward />}
              >
                Ver produtos
              </Button>
            </Reveal>
          </div>

          <Reveal as="div" className={styles.heroMedia} delay={120}>
            <div className={styles.heroFrame}>
              <img
                src={fachada}
                srcSet={`${fachada800} 800w, ${fachada} 978w`}
                sizes="(max-width: 960px) 92vw, 560px"
                alt="Fachada da Cybertec, na Rua Araruna, em Campo Mourão"
                width="978"
                height="1020"
                fetchPriority="high"
              />
            </div>
            <div className={styles.heroInset}>
              <img
                src={interior}
                srcSet={`${interior320} 320w, ${interior} 765w`}
                sizes="(max-width: 960px) 34vw, 240px"
                alt="Computador montado por dentro, com placa-mãe, cooler e fonte"
                width="765"
                height="1020"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section
        className={`container ${styles.section}`}
        aria-labelledby="servicos-titulo"
      >
        <Reveal as="span" className={styles.eyebrow}>
          Serviços
        </Reveal>
        <Reveal as="h2" id="servicos-titulo" className={styles.sectionTitle}>
          Nossos serviços
        </Reveal>

        <div className={styles.bento}>
          {destaques.map((servico, i) => (
            <Reveal
              key={servico.id}
              as="div"
              delay={i * 90}
              className={`${styles.tileWrap} ${styles[`tileWrap${i}`]}`}
            >
              <article className={styles.tile}>
                <div className={styles.tileCore}>
                  <img
                    src={servico.foto}
                    alt=""
                    className={styles.tileImg}
                    loading="lazy"
                  />
                  <div className={styles.tileShade} />
                  <div className={styles.tileBody}>
                    <h3 className={styles.tileTitle}>{servico.nome}</h3>
                    <p className={styles.tileText}>{servico.resumo}</p>
                    <Link
                      to={`/assistencia/${servico.id}`}
                      viewTransition
                      className={styles.tileLink}
                    >
                      Saiba mais
                      <span className={styles.tileArrow}>
                        <ArrowOutward fontSize="inherit" />
                      </span>
                      <span className="sr-only"> sobre {servico.nome}</span>
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal as="div" delay={270} className={styles.others}>
            <h3 className={styles.othersTitle}>Também fazemos</h3>
            <ul className={styles.othersList}>
              {outros.map((servico) => (
                <li key={servico.id}>
                  <Link
                    to={`/assistencia/${servico.id}`}
                    viewTransition
                    className={styles.otherLink}
                  >
                    <span className={styles.otherIcon}>
                      <servico.Icone aria-hidden="true" />
                    </span>
                    {servico.nome}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/assistencia" viewTransition className={styles.allLink}>
              Ver todos os serviços
              <ArrowForward fontSize="inherit" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* PLANOS PARA EMPRESAS */}
      <section className={styles.plans} aria-labelledby="planos-titulo">
        <div className={`container ${styles.plansInner}`}>
          <Reveal as="h2" id="planos-titulo" className={styles.plansTitle}>
            Suporte de TI para a sua empresa
          </Reveal>
          <Reveal as="p" className={styles.plansLede} delay={70}>
            Planos mensais cobrados por equipamento, a partir de{" "}
            {MINIMO_EQUIPAMENTOS} equipamentos. Do suporte remoto ilimitado ao
            backup, antivírus, firewall e segurança da informação aplicada à LGPD.
          </Reveal>
          <Reveal as="ul" className={styles.priceRail} delay={140}>
            {planos.map((plano) => (
              <li
                key={plano.nome}
                className={plano.destaque ? styles.priceItemFeatured : styles.priceItem}
              >
                <span className={styles.priceName}>{plano.nome}</span>
                <span className={styles.priceValue}>
                  R$ {plano.preco}
                  <small>mensal</small>
                </span>
              </li>
            ))}
          </Reveal>
          <Reveal as="div" delay={200}>
            <Button
              variant="contained"
              size="large"
              component={Link}
              to="/planos"
              viewTransition
              endIcon={<ArrowForward />}
            >
              Ver planos
            </Button>
          </Reveal>
        </div>
      </section>

      {/* PRODUTOS */}
      <div className={styles.productsBand}>
      <section className="container" aria-labelledby="produtos-titulo">
        <Reveal as="span" className={styles.eyebrow}>
          Loja
        </Reveal>
        <Reveal as="h2" id="produtos-titulo" className={styles.sectionTitle}>
          Produtos disponíveis
        </Reveal>

        {produtos === null && (
          <ul className={styles.productGrid} aria-hidden="true">
            {Array.from({ length: QUANTIDADE_HOME }).map((_, i) => (
              <li key={i} className={styles.skeleton}>
                <span className={styles.skeletonImg} />
                <span className={styles.skeletonLine} />
                <span className={styles.skeletonLineShort} />
              </li>
            ))}
          </ul>
        )}

        {produtos !== null && disponiveis.length === 0 && (
          <div className={styles.empty}>
            <p>No momento não conseguimos listar os produtos aqui.</p>
            <Button
              variant="outlined"
              href={SITE.links.mercadoLivre}
              target="_blank"
              rel="noopener noreferrer"
              endIcon={<ArrowOutward />}
            >
              Ver nossa loja no Mercado Livre
            </Button>
          </div>
        )}

        {disponiveis.length > 0 && (
          <ul className={styles.productGrid}>
            {disponiveis.map((produto, i) => (
              <Reveal
                as="li"
                key={produto.id}
                delay={Math.min(i * 60, 360)}
                className={styles.productItem}
              >
                <Cartao
                  titulo={produto.title}
                  preço={produto.price}
                  id={produto.id}
                  imagem={produto.image}
                  quantidade={produto.quantidade}
                  status={produto.status}
                />
              </Reveal>
            ))}
          </ul>
        )}

        <div className={styles.sectionAction}>
          <Button
            variant="outlined"
            size="large"
            component={Link}
            to="/produtos"
            viewTransition
            endIcon={<ArrowForward />}
          >
            Ver todos os produtos
          </Button>
        </div>
      </section>
      </div>

      {/* AVALIAÇÕES DO GOOGLE (some sozinha se o backend não responder) */}
      <Avaliacoes />

      {/* LOJA */}
      <section
        className={`container ${styles.visit}`}
        aria-labelledby="loja-titulo"
      >
        <img
          src={prateleiras}
          alt="Prateleiras da loja com gabinetes, fontes, monitores e periféricos"
          className={styles.visitImg}
          loading="lazy"
        />
        <Reveal as="div" className={styles.visitCard}>
          <h2 id="loja-titulo" className={styles.visitTitle}>
            Visite a loja
          </h2>
          <address className={styles.visitAddress}>
            {SITE.address.street}
            <br />
            {SITE.address.district}, {SITE.address.city} - {SITE.address.state}
          </address>
          <ul className={styles.visitHours}>
            {SITE.hours.map((h) => (
              <li key={h.label}>
                <strong>{h.label}</strong>
                <span>{h.value}</span>
              </li>
            ))}
          </ul>
          <div className={styles.visitActions}>
            <Button
              variant="contained"
              href={SITE.links.maps}
              target="_blank"
              rel="noopener noreferrer"
              startIcon={<PlaceOutlined />}
            >
              Como chegar
            </Button>
            <Button
              variant="outlined"
              component={Link}
              to="/contato"
              viewTransition
            >
              Contato
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
};

export default Home;
