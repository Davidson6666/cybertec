import React from "react";
import styles from "./Filtros.module.css";

const ORDENACOES = [
  { value: "", label: "Padrão" },
  { value: "asc", label: "Nome, A a Z" },
  { value: "desc", label: "Nome, Z a A" },
  { value: "preco-asc", label: "Menor preço" },
  { value: "preco-desc", label: "Maior preço" },
];

const Filtros = ({ categorias, selecionadas, onToggle, onLimpar, ordenar, onOrdenar, idPrefix }) => (
  <div className={styles.filtros}>
    <div className={styles.bloco}>
      <label htmlFor={`${idPrefix}-ordem`} className={styles.titulo}>
        Ordenar por
      </label>
      <select
        id={`${idPrefix}-ordem`}
        className={styles.select}
        value={ordenar}
        onChange={(e) => onOrdenar(e.target.value)}
      >
        {ORDENACOES.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>

    <fieldset className={styles.bloco}>
      <legend className={styles.legenda}>
        <span className={styles.titulo}>Categorias</span>
        {selecionadas.length > 0 && (
          <button type="button" className={styles.limpar} onClick={onLimpar}>
            Limpar
          </button>
        )}
      </legend>
      <ul className={styles.lista}>
        {Object.entries(categorias).map(([nome, ids]) => (
          <li key={nome}>
            <label className={styles.opcao}>
              <input
                type="checkbox"
                className={styles.check}
                checked={ids.every((id) => selecionadas.includes(id))}
                onChange={(e) => onToggle(ids, e.target.checked)}
              />
              <span>{nome}</span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  </div>
);

export default Filtros;
