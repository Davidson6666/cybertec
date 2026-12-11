# backend

## Avaliações do Google (`GET /avaliacoes`)

Devolve nota, total e as avaliações positivas com comentário da loja, via
Google Places API (New). O resultado fica em cache por 12 horas.

Variáveis de ambiente:

- `GOOGLE_PLACES_API_KEY` (obrigatória): chave do Google Cloud com a
  **Places API (New)** ativada. Sem ela o endpoint responde 503 e o site
  simplesmente não mostra a seção de avaliações.
- `GOOGLE_PLACE_ID` (opcional): ID do lugar (`ChIJ...`). Se não for
  informado, o backend descobre sozinho buscando pelo endereço da loja.
