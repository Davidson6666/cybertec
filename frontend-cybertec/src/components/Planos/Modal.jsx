import React, { useEffect, useRef } from "react";
import styles from "./Modais.module.css";
import Close from "@mui/icons-material/Close";

/**
 * Janela modal sobre <dialog> nativo: o navegador cuida do foco preso,
 * do Esc e da camada acima da página. `aberto` é o estado do pai.
 * O elemento com data-foco recebe o foco ao abrir.
 */
const Modal = ({ aberto, aoFechar, tamanho = "md", titulo, children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialogo = ref.current;
    if (aberto && !dialogo.open) {
      dialogo.showModal();
      dialogo.querySelector("[data-foco]")?.focus();
    } else if (!aberto && dialogo.open) {
      dialogo.close();
    }
  }, [aberto]);

  return (
    <dialog
      ref={ref}
      className={`${styles.modal} ${tamanho === "sm" ? styles.modalSm : ""}`}
      aria-labelledby={titulo}
      onClose={aoFechar}
      onClick={(e) => {
        // clique no fundo escurecido: o alvo é o próprio <dialog>
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className={styles.nucleo}>
        <button
          type="button"
          className={styles.fechar}
          aria-label="Fechar"
          onClick={() => ref.current.close()}
        >
          <Close />
        </button>
        {children}
      </div>
    </dialog>
  );
};

export default Modal;
