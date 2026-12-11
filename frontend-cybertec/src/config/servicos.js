import fotoSoftware from "../../imagem/Maintenance-Software.webp";
import fotoRedes from "../../imagem/servicos-instalacao-de-redes-MATRIZ.webp";
import detalheHardware from "../image/reparo_hardware.jpg";
import detalheRedes from "../image/eletrica.jpg";
import MemoryOutlined from "@mui/icons-material/MemoryOutlined";
import TerminalOutlined from "@mui/icons-material/TerminalOutlined";
import RouterOutlined from "@mui/icons-material/RouterOutlined";
import PrintOutlined from "@mui/icons-material/PrintOutlined";
import WaterDropOutlined from "@mui/icons-material/WaterDropOutlined";
import BackupOutlined from "@mui/icons-material/BackupOutlined";

// "id" é o parâmetro da rota /assistencia/:id; "idAntigo" era o endereço de
// antes (com acento e underline) e redireciona para o novo
export const servicos = [
  {
    id: "reparo-de-hardware",
    idAntigo: "Reparo_de_Hardware",
    nome: "Reparo de Hardware",
    resumo:
      "Conserto de componentes físicos como telas, teclados, placas-mãe, entre outros.",
    intro:
      "Manutenção preventiva e corretiva de computadores, notebooks e periféricos em Campo Mourão, com peças de qualidade.",
    tituloSeo: "Conserto de Notebook e Computador em Campo Mourão | Cybertec",
    descricaoSeo:
      "Conserto de notebook e computador em Campo Mourão: troca de tela, teclado e placa-mãe, limpeza técnica e upgrades. Peça seu orçamento pelo WhatsApp.",
    itens: [
      "Diagnóstico de falhas",
      "Troca de componentes (telas, teclados, placas-mãe e outros)",
      "Limpeza técnica",
      "Upgrades de desempenho",
      "Reparos em computadores, notebooks e periféricos",
    ],
    atende: "Uso doméstico, profissional e empresarial.",
    foto: detalheHardware,
    fotoDetalhe: detalheHardware,
    Icone: MemoryOutlined,
    mensagem:
      "Olá, gostaria de mais informações sobre os serviços de *Reparo de Hardware*.",
  },
  {
    id: "solucoes-de-software",
    idAntigo: "Soluções_de_Software",
    nome: "Soluções de Software",
    resumo:
      "Instalação, atualização e remoção de softwares, além de soluções para vírus e malware.",
    intro:
      "Instalação, atualização e configuração de sistemas, aplicativos e antivírus em Campo Mourão, com foco na segurança dos seus dados.",
    tituloSeo: "Remoção de Vírus e Instalação de Programas em Campo Mourão | Cybertec",
    descricaoSeo:
      "Remoção de vírus e malware, instalação e atualização de programas, sistemas operacionais e antivírus em Campo Mourão. Atendimento na loja ou remoto.",
    itens: [
      "Instalação, atualização e remoção de softwares",
      "Sistemas operacionais, aplicativos e ferramentas de produtividade",
      "Antivírus e remoção de vírus, malware e outras ameaças",
      "Suporte para o software funcionar sem interrupções",
    ],
    atende: "Uso doméstico, profissional e empresarial.",
    foto: fotoSoftware,
    fotoDetalhe: fotoSoftware,
    Icone: TerminalOutlined,
    mensagem:
      "Olá, gostaria de mais informações sobre os serviços de *Soluções de Software*.",
  },
  {
    id: "instalacao-de-redes",
    idAntigo: "Instalação_de_Redes",
    nome: "Instalação de Redes",
    resumo:
      "Configuração e manutenção de redes domésticas e empresariais.",
    intro:
      "Instalação e configuração de redes cabeadas e Wi-Fi em Campo Mourão, ajustadas à necessidade de cada cliente.",
    tituloSeo: "Instalação de Redes e Wi-Fi em Campo Mourão | Cybertec",
    descricaoSeo:
      "Instalação e configuração de redes cabeadas e Wi-Fi para casas e empresas em Campo Mourão. Solicite um orçamento pelo WhatsApp.",
    itens: [
      "Projeto e instalação de redes cabeadas e sem fio",
      "Configuração de roteadores, switches e pontos de acesso",
      "Cobertura e desempenho ajustados ao ambiente",
      "Proteção contra acessos não autorizados",
    ],
    atende: "Residências, escritórios e empresas.",
    foto: fotoRedes,
    fotoDetalhe: detalheRedes,
    Icone: RouterOutlined,
    mensagem:
      "Olá, gostaria de mais informações sobre os serviços de *Instalação de Redes*.",
  },
  {
    id: "manutencao-de-impressoras",
    idAntigo: "Manutenção_de_Impressoras",
    nome: "Manutenção de Impressoras",
    resumo:
      "Reparo e manutenção de impressoras de diversas marcas e modelos.",
    intro:
      "Diagnóstico, reparo e limpeza técnica de impressoras de várias marcas e modelos, em Campo Mourão.",
    tituloSeo: "Manutenção de Impressoras em Campo Mourão | Cybertec",
    descricaoSeo:
      "Conserto, limpeza técnica e manutenção de impressoras de várias marcas em Campo Mourão. Peça seu orçamento pelo WhatsApp.",
    itens: [
      "Diagnóstico e reparo",
      "Limpeza técnica e ajustes",
      "Peças de reposição originais",
      "Solução de atolamento de papel, falhas de impressão e problemas de conectividade",
    ],
    atende: "Clientes residenciais e empresariais.",
    Icone: PrintOutlined,
    mensagem:
      "Olá, gostaria de mais informações sobre os serviços de *Manutenção de Impressoras*.",
  },
  {
    id: "recarga-de-tinta-e-toner",
    idAntigo: "Recarga_de_tinta_e_toner",
    nome: "Recarga de tinta e toner",
    resumo:
      "Serviço de recarga para cartuchos de tinta e toner para impressoras.",
    intro:
      "Recarga de cartuchos e toners em Campo Mourão, uma alternativa econômica e sustentável para reduzir o custo de impressão.",
    tituloSeo: "Recarga de Tinta e Toner em Campo Mourão | Cybertec",
    descricaoSeo:
      "Recarga de cartuchos de tinta e toner em Campo Mourão: uma alternativa econômica para reduzir o custo de impressão. Fale com a Cybertec.",
    itens: [
      "Insumos de alta qualidade",
      "Recarga conforme as especificações de cada modelo de impressora",
      "Impressões consistentes, sem vazamentos ou falhas",
    ],
    Icone: WaterDropOutlined,
    mensagem:
      "Olá, gostaria de mais informações sobre os serviços de *Recarga de Tinta e Toners*.",
  },
  {
    id: "formatacao-e-backup",
    idAntigo: "Formatação_e_Backup",
    nome: "Formatação e Backup",
    resumo: "Formatação de computadores e backup de dados importantes.",
    intro:
      "Formatação de computadores e notebooks em Campo Mourão com backup seguro: o sistema é reinstalado sem você perder seus arquivos.",
    tituloSeo: "Formatação de Computador e Backup em Campo Mourão | Cybertec",
    descricaoSeo:
      "Formatação de computador e notebook com backup seguro em Campo Mourão: o sistema é reinstalado sem você perder seus arquivos.",
    itens: [
      "Backup de arquivos, documentos e fotos antes da formatação",
      "Reinstalação do sistema operacional",
      "Sistema atualizado e drivers instalados",
      "Softwares essenciais configurados e equipamento pronto para uso",
    ],
    Icone: BackupOutlined,
    mensagem:
      "Olá, gostaria de mais informações sobre os serviços de *Formatação e Backup*.",
  },
];

export const servicoPorId = (id) => servicos.find((s) => s.id === id);

export const servicoPorIdAntigo = (id) =>
  servicos.find((s) => s.idAntigo === id);
