// Avaliações da loja no Google, via Places API (New).
// A API entrega no máximo as 5 avaliações mais relevantes, então o resultado
// fica em cache em memória: o site recarrega à vontade sem gerar custo.

const PLACES_URL = "https://places.googleapis.com/v1";
const CACHE_MS = 12 * 60 * 60 * 1000;
const TIMEOUT_MS = 8000;

// Usado só para descobrir o Place ID quando GOOGLE_PLACE_ID não está definido
const BUSCA_PADRAO = "Cybertec Informática, Rua Araruna 873, Campo Mourão PR";

let placeId = process.env.GOOGLE_PLACE_ID || null;
let cache = null; // { dados, expiraEm }
let emAndamento = null;

const chamarGoogle = async (url, { method = "GET", body, fieldMask }) => {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) {
    const erro = new Error("GOOGLE_PLACES_API_KEY não configurada");
    erro.status = 503;
    throw erro;
  }

  const resposta = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": fieldMask,
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!resposta.ok) {
    const detalhe = await resposta.text().catch(() => "");
    const erro = new Error(`Google Places respondeu ${resposta.status}: ${detalhe.slice(0, 300)}`);
    erro.status = 502;
    throw erro;
  }
  return resposta.json();
};

const descobrirPlaceId = async () => {
  if (placeId) return placeId;
  const { places } = await chamarGoogle(`${PLACES_URL}/places:searchText`, {
    method: "POST",
    body: { textQuery: BUSCA_PADRAO, languageCode: "pt-BR", regionCode: "BR" },
    fieldMask: "places.id",
  });
  if (!places?.[0]?.id) {
    const erro = new Error("Loja não encontrada no Google Places");
    erro.status = 502;
    throw erro;
  }
  placeId = places[0].id;
  return placeId;
};

const buscarNoGoogle = async () => {
  const id = await descobrirPlaceId();
  const lugar = await chamarGoogle(`${PLACES_URL}/places/${id}?languageCode=pt-BR&regionCode=BR`, {
    fieldMask: "rating,userRatingCount,googleMapsUri,reviews",
  });

  const avaliacoes = (lugar.reviews || [])
    .map((r) => ({
      autor: r.authorAttribution?.displayName || "Cliente do Google",
      foto: r.authorAttribution?.photoUri || null,
      perfil: r.authorAttribution?.uri || null,
      nota: r.rating,
      texto: (r.text?.text || r.originalText?.text || "").trim(),
      quando: r.relativePublishTimeDescription || "",
    }))
    // só entram avaliações positivas e com comentário; a nota geral abaixo
    // continua sendo a real do Google, com todas as avaliações
    .filter((r) => r.texto && r.nota >= 4);

  return {
    nota: lugar.rating ?? null,
    total: lugar.userRatingCount ?? null,
    url: lugar.googleMapsUri || null,
    avaliacoes,
  };
};

export const obterAvaliacoes = async () => {
  if (cache && cache.expiraEm > Date.now()) return cache.dados;

  // várias visitas ao mesmo tempo compartilham uma única consulta
  emAndamento ??= buscarNoGoogle()
    .then((dados) => {
      cache = { dados, expiraEm: Date.now() + CACHE_MS };
      return dados;
    })
    .catch((erro) => {
      // se o Google falhar, melhor mostrar o que já tínhamos do que nada
      if (cache) {
        console.warn("Falha ao renovar avaliações, usando cache antigo:", erro.message);
        cache.expiraEm = Date.now() + 10 * 60 * 1000;
        return cache.dados;
      }
      throw erro;
    })
    .finally(() => {
      emAndamento = null;
    });

  return emAndamento;
};
