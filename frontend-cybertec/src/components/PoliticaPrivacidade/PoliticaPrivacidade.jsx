import React from "react";
import styles from "./PoliticaPrivacidade.module.css";
import PageHeader from "../PageHeader/PageHeader";
import Reveal from "../Reveal/Reveal";

const sections = [
  {
    title: "1. Quem somos",
    blocks: [
      {
        type: "p",
        text: "A Cybertec Informática, inscrita no CNPJ sob o nº 62.331.041/0001-18, com sede em Campo Mourão, Paraná, é uma empresa de prestação de serviços de tecnologia da informação, incluindo:",
      },
      {
        type: "ul",
        items: [
          "Assistência técnica e manutenção de computadores, notebooks e impressoras;",
          "Venda de produtos de informática (hardware, periféricos e acessórios);",
          "Suporte técnico remoto e presencial para pessoas físicas e jurídicas;",
          "Planos de suporte de TI gerenciado para empresas.",
        ],
      },
      {
        type: "p",
        text: "Esta Política de Privacidade descreve como coletamos, usamos, armazenamos, compartilhamos e protegemos dados pessoais, em conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD, Lei nº 13.709/2018).",
      },
      {
        type: "p",
        text: "Ao navegar em nosso site, preencher formulários, realizar compras, contratar serviços ou entrar em contato via WhatsApp ou e-mail, você declara ter lido e compreendido esta Política.",
      },
    ],
  },
  {
    title: "2. Definições",
    blocks: [
      {
        type: "ul",
        items: [
          { label: "Titular", text: "pessoa natural a quem se referem os dados pessoais tratados." },
          { label: "Controlador", text: "quem toma as decisões sobre o tratamento de dados. No contexto de serviços prestados a empresas, o cliente contratante é o controlador dos dados de seus funcionários e usuários." },
          { label: "Operador", text: "quem realiza o tratamento em nome do controlador. A Cybertec Informática atua como operadora quando presta suporte técnico a empresas contratantes." },
          { label: "Encarregado (DPO)", text: "pessoa indicada pela Cybertec Informática para receber comunicações de titulares e da ANPD." },
        ],
      },
    ],
  },
  {
    title: "3. Dados pessoais que coletamos",
    blocks: [
      {
        type: "p",
        text: "Coletamos apenas os dados estritamente necessários para as finalidades descritas nesta Política, observando o princípio da minimização.",
      },
      { type: "h3", text: "3.1. Dados fornecidos diretamente por você:" },
      {
        type: "ul",
        items: [
          { label: "Identificação e contato", text: "nome completo, CPF/CNPJ, e-mail, telefone/WhatsApp, endereço para entrega e cobrança, cidade, estado, CEP." },
          { label: "Dados de compra", text: "informações necessárias à emissão de notas fiscais, processamento de pagamentos e entrega de produtos." },
          { label: "Dados contratuais", text: "informações para execução de contratos de suporte técnico, registro de chamados e histórico de atendimentos." },
          { label: "Dados de suporte técnico", text: "descrição de problemas, informações sobre equipamentos e sistemas, e dados de acesso necessários para a prestação do serviço." },
        ],
      },
      { type: "h3", text: "3.2. Dados coletados automaticamente:" },
      {
        type: "ul",
        items: [
          { label: "Dados de navegação", text: "ao acessar o site, nosso provedor de hospedagem pode registrar endereço IP, data e hora, navegador e páginas acessadas em registros técnicos de funcionamento e segurança. Não utilizamos ferramentas de análise ou de rastreamento de comportamento." },
        ],
      },
      { type: "h3", text: "3.3. Dados de clientes PJ (tratamento como operador):" },
      {
        type: "p",
        text: "Quando prestamos suporte técnico a uma empresa contratante, podemos ter acesso a dados pessoais de funcionários e usuários dessa empresa (nome, e-mail corporativo, ramal, informações de login em sistemas internos). Nesse caso:",
      },
      {
        type: "ul",
        items: [
          "A empresa contratante é a controladora desses dados.",
          "A Cybertec Informática atua exclusivamente como operadora, tratando os dados conforme as instruções documentadas do cliente e nos limites do contrato de prestação de serviços.",
          "Não utilizamos esses dados para finalidades próprias.",
        ],
      },
      { type: "h3", text: "3.4. Contato por WhatsApp, e-mail e formulários do site:" },
      {
        type: "p",
        text: "Os formulários do site, como o de contratação de planos, não gravam seus dados em nossos servidores. Ao enviar, o site abre o WhatsApp com uma mensagem pronta com o que você preencheu (nome, empresa, e-mail, telefone e quantidade de equipamentos), e essa mensagem chega até nós por lá. O WhatsApp é operado pela Meta e segue a política de privacidade dela. Usamos esses dados apenas para responder ao seu contato e elaborar a proposta.",
      },
    ],
  },
  {
    title: "4. Finalidades e bases legais do tratamento",
    blocks: [
      {
        type: "table",
        headers: ["Finalidade", "Base legal (LGPD)"],
        rows: [
          ["Processar compras, emitir notas fiscais e realizar entregas", "Execução de contrato (art. 7º, V)"],
          ["Prestar serviços de assistência técnica e suporte", "Execução de contrato (art. 7º, V)"],
          ["Executar contratos de planos de suporte gerenciado", "Execução de contrato (art. 7º, V)"],
          ["Responder solicitações de contato, orçamentos e dúvidas", "Procedimentos preliminares ao contrato (art. 7º, V) ou legítimo interesse (art. 7º, IX)"],
          ["Cumprir obrigações legais, fiscais e regulatórias", "Obrigação legal ou regulatória (art. 7º, II)"],
          ["Exibir o mapa da loja e avaliações de clientes no site", "Legítimo interesse (art. 7º, IX)"],
          ["Garantir segurança da informação e prevenir fraudes", "Legítimo interesse (art. 7º, IX)"],
        ],
      },
      {
        type: "p",
        text: "Não utilizamos dados pessoais para finalidades incompatíveis com as aqui descritas.",
      },
    ],
  },
  {
    title: "5. Cookies e tecnologias semelhantes",
    blocks: [
      {
        type: "p",
        text: "Cookies são pequenos arquivos armazenados no seu dispositivo por sites que você visita. Este site não utiliza cookies de análise (como o Google Analytics), de marketing ou de publicidade. Por isso, não exibe banner de consentimento de cookies.",
      },
      {
        type: "p",
        text: "Alguns recursos de terceiros exibidos no site podem receber seu endereço IP e armazenar cookies ou informações no seu navegador, por conta própria: o mapa da página de Contato, quando exibido, e as fotos das avaliações de clientes, que são do Google. Esses terceiros tratam os dados conforme as próprias políticas de privacidade.",
      },
      {
        type: "p",
        text: "Você pode bloquear ou apagar cookies a qualquer momento nas configurações do seu navegador.",
      },
    ],
  },
  {
    title: "6. Compartilhamento de dados",
    blocks: [
      { type: "p", text: "Não vendemos, alugamos ou comercializamos dados pessoais." },
      { type: "p", text: "Podemos compartilhar dados pessoais, de forma limitada e segura, apenas com:" },
      {
        type: "ul",
        items: [
          { label: "Hospedagem e infraestrutura do site", text: "Render e Cloudflare, com servidores fora do Brasil." },
          { label: "Mapa e avaliações", text: "Google." },
          { label: "Contato por WhatsApp", text: "Meta (WhatsApp)." },
          { label: "Produtos", text: "ao clicar em \"Ver no Mercado Livre\" você sai do nosso site e passa a ser regido pela política de privacidade do Mercado Livre." },
          "Fornecedores e operadores que atuam em nosso nome sob contrato e instruções (ex.: ferramentas de e-mail, plataformas de gestão de chamados, meios de pagamento, transportadoras). Esses terceiros são contratualmente obrigados a proteger os dados e tratá-los apenas conforme nossas instruções.",
          "Parceiros tecnológicos estritamente necessários para a entrega do serviço contratado (ex.: provedores de nuvem, antivírus gerenciado).",
          "Autoridades competentes, quando exigido por lei, regulação ou ordem judicial.",
        ],
      },
      {
        type: "p",
        text: "Nossa hospedagem utiliza servidores no exterior (por exemplo, nos Estados Unidos). Nessas transferências internacionais, adotamos as salvaguardas previstas na LGPD, incluindo cláusulas contratuais específicas ou decisões de adequação da ANPD.",
      },
    ],
  },
  {
    title: "7. Segurança das informações",
    blocks: [
      {
        type: "p",
        text: "Adotamos medidas técnicas e administrativas para proteger dados pessoais contra acessos não autorizados, perda, alteração, destruição ou qualquer forma de tratamento inadequado. Essas medidas incluem:",
      },
      {
        type: "ul",
        items: [
          "Armazenamento em servidores protegidos e ambientes controlados.",
          "Controle de acesso restrito, com autenticação e princípio do menor privilégio.",
          "Uso de criptografia e autenticação de múltiplos fatores em sistemas críticos.",
          "Termos de confidencialidade assinados por colaboradores e prestadores de serviço.",
          "Registro e monitoramento de acessos a dados pessoais.",
        ],
      },
      {
        type: "p",
        text: "Nenhum sistema é absolutamente invulnerável. Em caso de incidente de segurança que possa acarretar risco ou dano relevante aos titulares, comunicaremos a ANPD e os titulares afetados, conforme o art. 48 da LGPD.",
      },
    ],
  },
  {
    title: "8. Retenção de dados",
    blocks: [
      {
        type: "p",
        text: "Os dados pessoais serão mantidos pelo período necessário ao cumprimento das finalidades descritas nesta Política, ou conforme exigência legal, regulatória ou contratual.",
      },
      {
        type: "ul",
        items: [
          { label: "Dados de compra e fiscais", text: "mantidos pelo prazo legal de guarda de documentos fiscais e contábeis (mínimo de 5 anos, conforme legislação aplicável)." },
          { label: "Dados de contato e propostas", text: "mantidos pelo tempo necessário ao relacionamento comercial e por até 5 anos após o último contato, para fins de defesa em eventuais disputas." },
          { label: "Dados de clientes PJ (como operador)", text: "mantidos conforme instruções do cliente controlador e eliminados ao término do contrato, salvo obrigação legal de retenção." },
          { label: "Dados de suporte técnico", text: "mantidos pelo tempo necessário à prestação do serviço e para fins de histórico e garantia." },
        ],
      },
      {
        type: "p",
        text: "Após o término do prazo de retenção, os dados são eliminados ou anonimizados de forma segura.",
      },
    ],
  },
  {
    title: "9. Seus direitos como titular",
    blocks: [
      { type: "p", text: "Nos termos da LGPD, você pode exercer os seguintes direitos:" },
      {
        type: "ul",
        items: [
          { label: "Confirmação e acesso", text: "saber se tratamos seus dados e obter uma cópia deles." },
          { label: "Correção", text: "solicitar atualização ou retificação de dados incompletos, inexatos ou desatualizados." },
          { label: "Anonimização, bloqueio ou eliminação", text: "de dados desnecessários, excessivos ou tratados em desconformidade com a LGPD." },
          { label: "Portabilidade", text: "solicitar a transferência dos dados a outro fornecedor, mediante requisição expressa." },
          { label: "Eliminação", text: "de dados tratados com base no consentimento, ressalvadas as hipóteses legais de retenção." },
          { label: "Informação sobre compartilhamento", text: "saber com quais entidades públicas e privadas compartilhamos seus dados." },
          { label: "Informação sobre o consentimento", text: "ser informado sobre a possibilidade de não fornecer consentimento e sobre as consequências da recusa." },
          { label: "Revogação do consentimento", text: "a qualquer momento, quando o tratamento se basear nessa base legal." },
          { label: "Revisão de decisões automatizadas", text: "não tomamos decisões exclusivamente automatizadas que afetem você; se isso mudar, você poderá solicitar a revisão." },
          { label: "Oposição", text: "opor-se a tratamentos realizados sem o seu consentimento, quando houver descumprimento da LGPD." },
          { label: "Reclamação", text: "peticionar à Autoridade Nacional de Proteção de Dados (ANPD)." },
        ],
      },
      {
        type: "p",
        text: "Para exercer seus direitos, entre em contato pelo e-mail: dpo@cybertecinformatica.com.br. Responderemos no prazo de até 15 dias, prorrogável mediante justificativa.",
      },
    ],
  },
  {
    title: "10. Encarregado de dados (DPO)",
    blocks: [
      { type: "p", text: "Nosso encarregado de proteção de dados é:" },
      {
        type: "ul",
        items: [
          { label: "Nome/Setor", text: "Gerência da Cybertec" },
          { label: "E-mail", text: "dpo@cybertecinformatica.com.br" },
        ],
      },
      {
        type: "p",
        text: "O encarregado é o canal de comunicação entre você, a Cybertec Informática e a ANPD.",
      },
    ],
  },
  {
    title: "11. Crianças e adolescentes",
    blocks: [
      {
        type: "p",
        text: "Nosso site e nossos serviços não são direcionados a crianças e adolescentes. Não coletamos intencionalmente dados deles sem o consentimento de um dos pais ou do responsável legal. Se identificarmos esse tipo de coleta sem a autorização necessária, eliminaremos os dados.",
      },
    ],
  },
  {
    title: "12. Alterações nesta política",
    blocks: [
      {
        type: "p",
        text: "Esta Política pode ser atualizada periodicamente para refletir mudanças legais, regulatórias ou operacionais. A versão mais recente estará sempre disponível em nosso site, com a data da última atualização indicada no topo. Recomendamos que você a revise periodicamente.",
      },
    ],
  },
  {
    title: "13. Contato e foro",
    blocks: [
      {
        type: "p",
        text: "Em caso de dúvidas, solicitações ou reclamações sobre esta Política ou sobre o tratamento de seus dados pessoais, entre em contato:",
      },
      {
        type: "ul",
        items: [
          { label: "E-mail", text: "dpo@cybertecinformatica.com.br" },
          { label: "WhatsApp", text: "+55 44 99968-8228" },
          { label: "Endereço", text: "Rua Araruna, 873-B, Centro, Campo Mourão, PR, CEP 87302-210" },
        ],
      },
      {
        type: "p",
        text: "Fica eleito o foro da comarca de Campo Mourão, PR, para dirimir controvérsias decorrentes desta Política, ressalvado o direito do titular que seja consumidor de ajuizar a ação no foro de seu domicílio.",
      },
    ],
  },
];

const slug = (titulo) => "secao-" + titulo.split(".")[0];

const renderBlock = (block, idx) => {
  switch (block.type) {
    case "h3":
      return (
        <h3 key={idx} className={styles.subheading}>
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul key={idx} className={styles.list}>
          {block.items.map((item, i) =>
            typeof item === "string" ? (
              <li key={i}>{item}</li>
            ) : (
              <li key={i}>
                <strong>{item.label}:</strong> {item.text}
              </li>
            ),
          )}
        </ul>
      );
    case "table":
      return (
        <div key={idx} className={styles.table_wrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                {block.headers.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return (
        <p key={idx} className={styles.paragraph}>
          {block.text}
        </p>
      );
  }
};

const PoliticaPrivacidade = () => (
  <>
    <title>Política de Privacidade | Cybertec Informática</title>
    <meta
      name="description"
      content="Como a Cybertec Informática coleta, usa, armazena e protege dados pessoais, em conformidade com a LGPD."
    />

    <PageHeader
      title="Política de privacidade"
      eyebrow="LGPD"
      lede="Cybertec Informática. Última atualização: 10 de outubro de 2026."
    />

    <div className={`container ${styles.layout}`}>
      <nav className={styles.toc} aria-label="Índice da política">
        <p className={styles.tocTitulo}>Nesta página</p>
        <ol className={styles.tocLista}>
          {sections.map((section) => (
            <li key={section.title}>
              <a href={`#${slug(section.title)}`} className={styles.tocLink}>
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className={styles.document}>
        {sections.map((section) => (
          <Reveal
            as="section"
            key={section.title}
            id={slug(section.title)}
            className={styles.section}
            aria-labelledby={`${slug(section.title)}-t`}
          >
            <h2 id={`${slug(section.title)}-t`} className={styles.heading}>
              {section.title}
            </h2>
            {section.blocks.map((block, i) => renderBlock(block, i))}
          </Reveal>
        ))}
      </div>
    </div>
  </>
);

export default PoliticaPrivacidade;
