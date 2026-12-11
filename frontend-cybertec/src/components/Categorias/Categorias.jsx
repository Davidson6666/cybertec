import React from "react";
import { Link } from "react-router-dom";
import styles from "./Categorias.module.css";
import { categoriasProdutos } from "../../config/categorias";

const Categorias = () => (
  <div className={styles.dropdown}>
    <Link to="/produtos" viewTransition className={styles.all}>
      Todos os produtos
    </Link>
    <ul className={styles.grid}>
      {Object.entries(categoriasProdutos).map(([nome, ids]) => (
        <li key={nome}>
          <Link
            to="/produtos"
            state={{ categorias2: ids }}
            viewTransition
            className={styles.option}
          >
            {nome}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default Categorias;
