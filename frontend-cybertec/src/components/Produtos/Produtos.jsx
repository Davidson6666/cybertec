import React from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import styles from "./Produtos.module.css";

import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import TuneIcon from "@mui/icons-material/Tune";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import PageHeader from "../PageHeader/PageHeader";
import Reveal from "../Reveal/Reveal";
import Cartao from "./Cartão/Cartao";
import CartaoAlt from "./CartaoAlt/CartaoAlt";
import Filtros from "./Filtros/Filtros";
import { categoriasProdutos } from "../../config/categorias";
import { API_BASE } from "../../config/api";

const POR_PAGINA = 12;

const ordenadores = {
  asc: (a, b) => a.title.localeCompare(b.title),
  desc: (a, b) => b.title.localeCompare(a.title),
  "preco-asc": (a, b) => a.price - b.price,
  "preco-desc": (a, b) => b.price - a.price,
};

const Produtos = () => {
  const location = useLocation();
  const topoRef = React.useRef(null);

  // null = carregando, "erro" = falhou, [] ou [...] = carregado
  const [produtos, setProdutos] = React.useState(null);
  const [selecionadas, setSelecionadas] = React.useState(
    () => location.state?.categorias2 ?? [],
  );
  const [pesquisa, setPesquisa] = React.useState("");
  const [ordenar, setOrdenar] = React.useState("");
  const [visao, setVisao] = React.useState("grade");
  const [pagina, setPagina] = React.useState(0);
  const [filtrosAbertos, setFiltrosAbertos] = React.useState(false);

  const carregar = React.useCallback((signal) => {
    setProdutos(null);
    axios
      .get(`${API_BASE}/all`, { signal })
      .then(({ data }) => setProdutos(Array.isArray(data) ? data : []))
      .catch((error) => {
        if (axios.isCancel(error)) return;
        console.error("Erro ao buscar produtos:", error);
        setProdutos("erro");
      });
  }, []);

  React.useEffect(() => {
    const controller = new AbortController();
    carregar(controller.signal);
    return () => controller.abort();
  }, [carregar]);

  // Navegação vinda do menu de categorias (a rota já está aberta)
  React.useEffect(() => {
    if (location.state?.categorias2) {
      setSelecionadas(location.state.categorias2);
    }
  }, [location.state]);

  React.useEffect(() => {
    setPagina(0);
  }, [selecionadas, pesquisa, ordenar]);

  const alternarCategorias = (ids, marcado) => {
    setSelecionadas((atual) =>
      marcado
        ? [...new Set([...atual, ...ids])]
        : atual.filter((id) => !ids.includes(id)),
    );
  };

  const filtrados = React.useMemo(() => {
    if (!Array.isArray(produtos)) return [];
    const termo = pesquisa.trim().toLowerCase();
    const resultado = produtos.filter(
      (item) =>
        (selecionadas.length === 0 || selecionadas.includes(item.category)) &&
        (termo === "" || item.title.toLowerCase().includes(termo)),
    );
    if (ordenadores[ordenar]) resultado.sort(ordenadores[ordenar]);
    // disponíveis primeiro, mantendo a ordem escolhida (sort é estável)
    return resultado.sort(
      (a, b) =>
        Number(b.status === "active") - Number(a.status === "active"),
    );
  }, [produtos, selecionadas, pesquisa, ordenar]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const paginaAtual = filtrados.slice(
    pagina * POR_PAGINA,
    (pagina + 1) * POR_PAGINA,
  );

  const irParaPagina = (nova) => {
    setPagina(nova);
    topoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const limparTudo = () => {
    setSelecionadas([]);
    setPesquisa("");
    setOrdenar("");
  };

  const temFiltro =
    selecionadas.length > 0 || pesquisa.trim() !== "" || ordenar !== "";

  const painelFiltros = (prefixo) => (
    <Filtros
      idPrefix={prefixo}
      categorias={categoriasProdutos}
      selecionadas={selecionadas}
      onToggle={alternarCategorias}
      onLimpar={() => setSelecionadas([])}
      ordenar={ordenar}
      onOrdenar={setOrdenar}
    />
  );

  return (
    <>
      <title>Loja de Informática em Campo Mourão | Produtos | Cybertec Informática</title>
      <meta
        name="description"
        content="Loja de informática em Campo Mourão: mouses, teclados, kits e periféricos. Veja os produtos da Cybertec e finalize a compra no Mercado Livre."
      />

      <PageHeader
        title="Produtos"
      eyebrow="Loja"
        lede="Loja de informática em Campo Mourão: peças, periféricos e acessórios. Ao escolher um produto, você segue para o anúncio no Mercado Livre."
      />

      <div className={`container ${styles.layout}`} ref={topoRef}>
        <aside className={styles.sidebar} aria-label="Filtros">
          {painelFiltros("lateral")}
        </aside>

        <section className={styles.resultados} aria-label="Resultados">
          <div className={styles.toolbar}>
            <div className={styles.busca}>
              <SearchIcon className={styles.buscaIcone} aria-hidden="true" />
              <input
                type="search"
                className={styles.buscaInput}
                placeholder="Pesquisar produtos..."
                aria-label="Pesquisar produtos"
                value={pesquisa}
                onChange={(e) => setPesquisa(e.target.value)}
              />
              {pesquisa && (
                <button
                  type="button"
                  className={styles.buscaLimpar}
                  onClick={() => setPesquisa("")}
                  aria-label="Limpar busca"
                >
                  <ClearIcon fontSize="small" />
                </button>
              )}
            </div>

            <div className={styles.controles}>
              <Button
                className={styles.botaoFiltros}
                variant="outlined"
                startIcon={<TuneIcon />}
                onClick={() => setFiltrosAbertos(true)}
              >
                Filtros
                {selecionadas.length > 0 && ` (${selecionadas.length})`}
              </Button>
              <div className={styles.visao} role="group" aria-label="Modo de exibição">
                <button
                  type="button"
                  className={visao === "grade" ? styles.visaoAtiva : styles.visaoBotao}
                  onClick={() => setVisao("grade")}
                  aria-pressed={visao === "grade"}
                  aria-label="Exibir em grade"
                >
                  <GridViewRoundedIcon fontSize="small" />
                </button>
                <button
                  type="button"
                  className={visao === "lista" ? styles.visaoAtiva : styles.visaoBotao}
                  onClick={() => setVisao("lista")}
                  aria-pressed={visao === "lista"}
                  aria-label="Exibir em lista"
                >
                  <FormatListBulletedIcon fontSize="small" />
                </button>
              </div>
            </div>
          </div>

          <p className={styles.contagem} aria-live="polite">
            {Array.isArray(produtos)
              ? `${filtrados.length} ${filtrados.length === 1 ? "produto" : "produtos"}`
              : " "}
          </p>

          {produtos === null && (
            <ul className={styles.grade} aria-hidden="true">
              {Array.from({ length: 8 }).map((_, i) => (
                <li key={i} className={styles.esqueleto}>
                  <span className={styles.esqueletoImg} />
                  <span className={styles.esqueletoLinha} />
                  <span className={styles.esqueletoLinhaCurta} />
                </li>
              ))}
            </ul>
          )}

          {produtos === "erro" && (
            <div className={styles.estado}>
              <p>Não foi possível carregar os produtos agora.</p>
              <Button variant="contained" onClick={() => carregar()}>
                Tentar novamente
              </Button>
            </div>
          )}

          {Array.isArray(produtos) && filtrados.length === 0 && (
            <div className={styles.estado}>
              <p>Nenhum produto encontrado.</p>
              {temFiltro && (
                <Button variant="outlined" onClick={limparTudo}>
                  Limpar filtros
                </Button>
              )}
            </div>
          )}

          {paginaAtual.length > 0 && (
            <ul className={visao === "grade" ? styles.grade : styles.lista}>
              {paginaAtual.map((item, i) => (
                <Reveal
                  as="li"
                  key={item.id}
                  delay={Math.min(i * 50, 300)}
                  className={styles.item}
                >
                  {visao === "grade" ? (
                    <Cartao
                      titulo={item.title}
                      preço={item.price}
                      id={item.id}
                      imagem={item.image}
                      quantidade={item.quantidade}
                      status={item.status}
                    />
                  ) : (
                    <CartaoAlt
                      titulo={item.title}
                      preço={item.price}
                      id={item.id}
                      imagem={item.image}
                      quantidade={item.quantidade}
                      status={item.status}
                    />
                  )}
                </Reveal>
              ))}
            </ul>
          )}

          {totalPaginas > 1 && (
            <nav className={styles.paginacao} aria-label="Paginação">
              <button
                type="button"
                className={styles.pagBotao}
                onClick={() => irParaPagina(pagina - 1)}
                disabled={pagina === 0}
                aria-label="Página anterior"
              >
                <ArrowBackIcon fontSize="small" />
              </button>
              <span className={styles.pagTexto}>
                Página {pagina + 1} de {totalPaginas}
              </span>
              <button
                type="button"
                className={styles.pagBotao}
                onClick={() => irParaPagina(pagina + 1)}
                disabled={pagina >= totalPaginas - 1}
                aria-label="Próxima página"
              >
                <ArrowForwardIcon fontSize="small" />
              </button>
            </nav>
          )}
        </section>
      </div>

      <Drawer
        anchor="left"
        open={filtrosAbertos}
        onClose={() => setFiltrosAbertos(false)}
        slotProps={{
          paper: {
            sx: {
              width: "min(90vw, 360px)",
              borderTopRightRadius: "24px",
              borderBottomRightRadius: "24px",
              padding: "20px",
            },
          },
        }}
      >
        <div className={styles.drawerTopo}>
          <span className={styles.drawerTitulo}>Filtros</span>
          <IconButton
            aria-label="Fechar filtros"
            onClick={() => setFiltrosAbertos(false)}
          >
            <CloseIcon />
          </IconButton>
        </div>
        <div className={styles.drawerCorpo}>{painelFiltros("gaveta")}</div>
        <Button
          variant="contained"
          size="large"
          fullWidth
          onClick={() => setFiltrosAbertos(false)}
        >
          Ver {filtrados.length} {filtrados.length === 1 ? "produto" : "produtos"}
        </Button>
      </Drawer>
    </>
  );
};

export default Produtos;
