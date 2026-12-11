// Endereço do backend (produtos e avaliações). Em produção vem de VITE_API_URL.
export const API_BASE =
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_URL_LOCAL ||
  (window.location.hostname === "localhost" ? "http://localhost:3000" : "");
