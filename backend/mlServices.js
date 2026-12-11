import { pegarToken, updateToken } from "./tokens.js";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

export async function refreshToken() {
  const tokens = await pegarToken();
  const id = process.env.ID_APLICATIVO;
  const secret = process.env.SECRET;
  const url_refresh = process.env.URL;

  if (!id || !secret || !url_refresh || !tokens.refresh_token) {
    throw new Error("Credenciais do Mercado Livre ausentes para atualizar o token.");
  }

  const headers = {
    accept: "application/json",
    "content-type": "application/x-www-form-urlencoded",
  };

  const dados = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: id,
    client_secret: secret,
    refresh_token: tokens.refresh_token,
  });

  const resposta = await fetch(url_refresh, {
    method: "POST",
    headers,
    body: dados,
  });

  const response = await resposta.json();

  if (!response.access_token) {
    throw new Error("Falha ao renovar o token do Mercado Livre.");
  }

  await updateToken(response.access_token, response.refresh_token || tokens.refresh_token);
  return response.access_token;
}

export async function mlRequest(url, header = {}) {
  const { access_token } = await pegarToken();

  if (!access_token) {
    throw new Error("Token do Mercado Livre indisponível.");
  }

  const defaultHeader = {
    Authorization: `Bearer ${access_token}`,
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    Accept: "application/json",
  };

  const method = header.method || header.option || "GET";
  const headers = {
    ...defaultHeader,
    ...(header.headers || {}),
  };

  let response;
  try {
    response = await fetch(url, {
      method,
      ...header,
      headers,
    });
  } catch (error) {
    const cause = error.cause?.code || error.cause?.message || error.message;
    throw new Error(`Falha de conexão com o Mercado Livre (${url}): ${cause}`);
  }

  if (response.status === 401) {
    const newToken = await refreshToken();
    let retryResponse;
    try {
      retryResponse = await fetch(url, {
        method,
        ...header,
        headers: {
          ...defaultHeader,
          Authorization: `Bearer ${newToken}`,
          ...(header.headers || {}),
        },
      });
    } catch (error) {
      const cause = error.cause?.code || error.cause?.message || error.message;
      throw new Error(`Falha de conexão com o Mercado Livre após renovar o token (${url}): ${cause}`);
    }

    if (!retryResponse.ok) {
      throw new Error(`Falha ao buscar dados no Mercado Livre: ${retryResponse.status}`);
    }

    return retryResponse.json();
  }

  if (!response.ok) {
    throw new Error(`Falha ao buscar dados no Mercado Livre: ${response.status}`);
  }

  return response.json();
}

