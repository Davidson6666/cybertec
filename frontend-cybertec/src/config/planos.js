// Os planos só são contratados a partir deste número de equipamentos
export const MINIMO_EQUIPAMENTOS = 5;

// Limite do simulador de investimento da página de planos
export const MAXIMO_SIMULADOR = 200;

export const planos = [
  {
    id: "essencial",
    nome: "Essencial",
    preco: "79,90",
    valor: 79.9,
    descricao: "Suporte remoto ilimitado para empresas em crescimento.",
    destaque: false,
    featuresTitulo: null,
    features: [
      "Atendimento com suporte remoto, WhatsApp e telefone ilimitado",
      "Prioridade em suporte conforme SLA*",
      "Organização física de equipamentos",
      "Ações preventivas essenciais",
      "Suporte a e-mails",
      "Configurações de impressoras",
      "3 visitas técnicas locais mensais",
    ],
    detalhes:
      "Para quem ainda não tem um processo estruturado de TI e sente que os problemas se acumulam sem prioridade clara. Na prática: abertura de chamado ilimitada por e-mail/WhatsApp, com atendimento remoto sem custo adicional por chamado. Fazemos o levantamento e a organização física dos equipamentos existentes (cabos, rede, etiquetagem), e aplicamos uma rotina básica de manutenção preventiva mensal, pra evitar que travamentos e lentidão virem parada de trabalho. Cobre também a configuração de impressoras compartilhadas e suporte à conta de e-mail corporativa. As 3 visitas técnicas mensais incluídas são reservadas pra o que exige presença física (troca de peça, cabeamento, instalação).",
  },
  {
    id: "profissional",
    nome: "Profissional",
    preco: "94,90",
    valor: 94.9,
    descricao:
      "Tudo do Essencial +, com maior cobertura operacional e segurança.",
    destaque: true,
    featuresTitulo: "Tudo do Essencial +",
    features: [
      "Gestão de ativos e inventário",
      "Gestão de segurança",
      "Consultoria para novas tecnologias",
      "Antivírus e firewall",
      "Suporte a rede cabo e Wi-Fi",
      "Controle de programas não autorizados",
      "Até 6 visitas técnicas locais mensais",
    ],
    detalhes:
      "Indicado quando a operação já depende de vários equipamentos e uma parada de rede ou uma falha de segurança tem custo real. Além de tudo do Essencial, mantemos um inventário atualizado de máquinas e licenças (o que existe, onde está, e quando precisa de atenção), com antivírus e firewall gerenciados centralmente: os alertas chegam pra nossa equipe, não só pra tela do funcionário. Bloqueamos instalação de programas não autorizados na rede, damos suporte à estrutura de rede cabeada e Wi-Fi, e oferecemos consultoria pontual quando vocês avaliarem trocar ou adicionar alguma tecnologia. 6 visitas técnicas mensais incluídas.",
  },
  {
    id: "premium",
    nome: "Premium",
    preco: "114,90",
    valor: 114.9,
    descricao: "Gestão completa com governança, backup e suporte premium.",
    destaque: false,
    featuresTitulo: "Tudo do Profissional +",
    features: [
      "Governança",
      "Backup e nuvem",
      "Testes de restauração de backup",
      "Segurança de Informação (TI) aplicada à LGPD",
      "Até 9 visitas técnicas locais mensais",
    ],
    detalhes:
      "Pensado pra empresas onde perder dados ou ficar exposto legalmente não é uma opção. Cobre tudo do Profissional, e adiciona backup em nuvem com testes reais de restauração periódicos: não adianta ter backup se, na hora H, o arquivo não abre ou não restaura. Segurança da informação (TI) aplicada à LGPD (o que muitas empresas pequenas ainda deixam passar e pode gerar multa). Governança de TI significa que temos visibilidade e relatório do que está acontecendo na sua infraestrutura, não só reação a problema. 9 visitas técnicas mensais e prioridade de atendimento acima dos outros planos.",
  },
];
