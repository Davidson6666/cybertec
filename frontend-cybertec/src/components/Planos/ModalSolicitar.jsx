import React, { useState } from "react";
import styles from "./Modais.module.css";
import Modal from "./Modal";
import { whatsappLink } from "../../config/site";
import { MINIMO_EQUIPAMENTOS } from "../../config/planos";

import Button from "@mui/material/Button";
import ArrowOutward from "@mui/icons-material/ArrowOutward";

const mensagens = {
  nome: "Informe seu nome completo.",
  empresa: "Informe o nome da empresa.",
  email: "Informe um e-mail válido.",
  telefone: "Informe um WhatsApp com DDD.",
  qtd: `A contratação começa em ${MINIMO_EQUIPAMENTOS} equipamentos.`,
};

const mascaraTelefone = (texto) => {
  const d = texto.replace(/\D/g, "").slice(0, 11);
  if (d.length > 7) return `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}`;
  if (d.length > 2) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return d;
};

const validar = (v) => {
  const erros = {};
  if (!v.nome.trim()) erros.nome = mensagens.nome;
  if (!v.empresa.trim()) erros.empresa = mensagens.empresa;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) erros.email = mensagens.email;
  if (v.telefone.replace(/\D/g, "").length < 10) erros.telefone = mensagens.telefone;
  if (v.qtd.trim() !== "" && +v.qtd < MINIMO_EQUIPAMENTOS) erros.qtd = mensagens.qtd;
  return erros;
};

const Campo = ({ id, rotulo, erro, larga, ...input }) => (
  <div className={`${styles.campo} ${larga ? styles.campoLargo : ""}`}>
    <label htmlFor={id}>{rotulo}</label>
    <input
      id={id}
      className={erro ? styles.invalido : ""}
      aria-invalid={erro ? "true" : "false"}
      aria-describedby={erro ? `${id}-erro` : undefined}
      {...input}
    />
    <p id={`${id}-erro`} className={styles.erro} aria-live="polite">
      {erro}
    </p>
  </div>
);

// remonta a cada abertura (key), então o estado do formulário sempre começa limpo
const Formulario = ({ plano, qtdInicial, aoEnviar }) => {
  const [valores, setValores] = useState({
    nome: "",
    empresa: "",
    email: "",
    telefone: "",
    qtd: String(qtdInicial),
  });
  const [erros, setErros] = useState({});

  const mudar = (campo) => (e) => {
    const valor = campo === "telefone" ? mascaraTelefone(e.target.value) : e.target.value;
    setValores((v) => ({ ...v, [campo]: valor }));
  };

  const enviar = (e) => {
    e.preventDefault();
    const encontrados = validar(valores);
    setErros(encontrados);

    const primeiro = Object.keys(encontrados)[0];
    if (primeiro) {
      e.currentTarget.elements[primeiro]?.focus();
      return;
    }

    const linhas = [
      "Olá! Gostaria de solicitar o suporte de TI.",
      "",
      `*Plano Escolhido:* ${plano.nome}`,
      "",
      `*Nome:* ${valores.nome.trim()}`,
      "",
      `*Empresa:* ${valores.empresa.trim()}`,
      "",
      `*E-mail:* ${valores.email.trim()}`,
      "",
      `*Telefone:* ${valores.telefone.trim()}`,
    ];
    if (valores.qtd.trim()) {
      linhas.push("", `*Equipamentos (aprox.):* ${valores.qtd.trim()}`);
    }

    window.open(
      whatsappLink(linhas.join("\n")),
      "_blank",
      "noopener,noreferrer",
    );
    aoEnviar();
  };

  return (
    <form className={styles.form} onSubmit={enviar} noValidate>
      <Campo
        id="solicitar-nome"
        name="nome"
        rotulo="Nome completo"
        autoComplete="name"
        required
        data-foco
        value={valores.nome}
        onChange={mudar("nome")}
        erro={erros.nome}
      />
      <Campo
        id="solicitar-empresa"
        name="empresa"
        rotulo="Nome da empresa"
        autoComplete="organization"
        required
        value={valores.empresa}
        onChange={mudar("empresa")}
        erro={erros.empresa}
      />
      <Campo
        id="solicitar-email"
        name="email"
        type="email"
        rotulo="E-mail"
        autoComplete="email"
        spellCheck={false}
        required
        value={valores.email}
        onChange={mudar("email")}
        erro={erros.email}
      />
      <Campo
        id="solicitar-telefone"
        name="telefone"
        type="tel"
        inputMode="tel"
        rotulo="WhatsApp"
        autoComplete="tel"
        placeholder="(44) 99999-9999"
        required
        value={valores.telefone}
        onChange={mudar("telefone")}
        erro={erros.telefone}
      />
      <Campo
        larga
        id="solicitar-qtd"
        name="qtd"
        type="number"
        inputMode="numeric"
        rotulo={`Quantidade de equipamentos (mínimo ${MINIMO_EQUIPAMENTOS})`}
        autoComplete="off"
        min={MINIMO_EQUIPAMENTOS}
        max={999}
        value={valores.qtd}
        onChange={mudar("qtd")}
        erro={erros.qtd}
      />
      <Button
        className={styles.enviar}
        type="submit"
        variant="contained"
        size="large"
        fullWidth
        endIcon={<ArrowOutward />}
      >
        Continuar no WhatsApp
      </Button>
    </form>
  );
};

const ModalSolicitar = ({ plano, aberto, aoFechar, abertura, qtdInicial }) => (
  <Modal aberto={aberto} aoFechar={aoFechar} tamanho="sm" titulo="solicitar-titulo">
    <p className={styles.kicker}>Solicitar plano {plano.nome}</p>
    <h2 id="solicitar-titulo" className={styles.titulo}>
      Fale com nossa equipe
    </h2>
    <p className={styles.texto}>
      Preencha os dados e continue a conversa direto no WhatsApp.
    </p>
    <Formulario
      key={abertura}
      plano={plano}
      qtdInicial={qtdInicial}
      aoEnviar={aoFechar}
    />
  </Modal>
);

export default ModalSolicitar;
