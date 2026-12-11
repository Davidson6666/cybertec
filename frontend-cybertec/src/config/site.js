export const SITE = {
  name: "Cybertec Informática",
  url: "https://cybertecinformatica.com.br",
  tagline: "Soluções em Informática",
  cnpj: "62.331.041/0001-18",
  email: "cybertec.2010@hotmail.com",
  dpoEmail: "dpo@cybertecinformatica.com.br",
  whatsapp: "5544999688228",
  phoneDisplay: "(44) 99968-8228",
  address: {
    street: "Rua Araruna, 873-B",
    district: "Centro",
    city: "Campo Mourão",
    state: "PR",
    zip: "87302-210",
  },
  hours: [
    { label: "Segunda a sexta", value: "08:30 às 12:00 e 13:30 às 18:00" },
    { label: "Sábado", value: "08:30 às 12:30" },
  ],
  links: {
    maps: "https://maps.app.goo.gl/QbgGQnnLqsguCHd56",
    facebook: "https://www.facebook.com/CYBERTECINFORMATICA/",
    instagram: "https://www.instagram.com/cybertec.informatica/",
    mercadoLivre:
      "https://lista.mercadolivre.com.br/_CustoFrete_Gratis_CustId_185272481_NoIndex_True?item_id=MLB4480354447&category_id=MLB3843&seller_id=185272481&client=recoview-selleritems&recos_listing=true#applied_filter_id%3Dshipping_cost_highlighted_free%26applied_filter_name%3DCusto+de+envio%26applied_filter_order%3D1%26applied_value_id%3Dfree%26applied_value_name%3DGr%C3%A1tis%26applied_value_order%3D1%26applied_value_results%3D35%26is_custom%3Dfalse",
    mlPrivacidade: "https://www.mercadolivre.com.br/privacidade",
    mlTrocas:
      "https://www.mercadolivre.com.br/ajuda/politicas-devolucion_16914",
  },
};

export const whatsappLink = (message, number = SITE.whatsapp) =>
  `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

// ids do Mercado Livre vêm como "MLB123": a URL do anúncio é "MLB-123"
export const produtoUrl = (id) =>
  `https://produto.mercadolivre.com.br/${id.slice(0, 3)}-${id.slice(3)}`;

export const formatBRL = (value) =>
  Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
