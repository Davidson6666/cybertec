import fetch from "node-fetch";
import express from "express";
import cors from "cors";
import path from "path";
import { mlRequest } from "./mlServices.js";
import { obterAvaliacoes } from "./googleReviews.js";

import dotenv from "dotenv";
dotenv.config();

const app = express();
const __dirname = path.resolve();

const rawAllowedOrigins = process.env.ALLOWED_ORIGINS || "http://localhost:5173";
const allowedOrigins = rawAllowedOrigins
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, "").toLowerCase())
  .filter(Boolean)
  .flatMap((origin) => {
    if (!/^https?:\/\//i.test(origin)) {
      return [origin];
    }

    const normalized = [origin];
    if (origin.includes("://www.")) {
      normalized.push(origin.replace("://www.", "://"));
    } else {
      normalized.push(origin.replace("://", "://www."));
    }
    return normalized.map((value) => value.replace(/\/$/, "").toLowerCase());
  })
  .filter((value, index, array) => array.indexOf(value) === index);

app.use(
  cors({
    origin: function (origin, callback) {
      // Permite ferramentas sem origin (ex: curl, Postman, health checks)
      if (!origin) return callback(null, true);

      const normalized = origin.trim().replace(/\/$/, "").toLowerCase();

      const isAllowed = allowedOrigins.some((allowed) => {
        if (normalized === allowed) return true;
        const noWww = (str) => str.replace("://www.", "://");
        return noWww(normalized) === noWww(allowed);
      });

      if (isAllowed) {
        callback(null, true);
      } else {
        console.warn("CORS bloqueado para origin:", origin, "| permitidos:", allowedOrigins);
        callback(new Error("Not allowed by CORS"));
      }
    },
  }),
);

app.use(express.static(path.join(__dirname, "public")));

app.get("/AcessToken", async (req, res) => {
  const id = process.env.ID_APLICATIVO;

  const secret = process.env.SECRET;

  const refresh = "usar refresh token do supabase";

  const url_refresh = process.env.URL;

  const headers = {
    accept: "application/json",
    "content-type": "application/x-www-form-urlencoded",
  };

  const dados = `grant_type=refresh_token&client_id=${id}&client_secret=${secret}&refresh_token=${refresh}`;

  const resposta = await fetch(url_refresh, {
    method: "POST",
    headers: headers,
    body: dados,
  });

  const json = await resposta.json();

  if (!resposta.ok) {
    return res.status(400).json(json);
  }

  res.json(json);
});

app.get("/seller-id", async (req, res) => {
  try {
    const access_token = process.env.ML_ACCESS_TOKEN;
    const nickname = "FLF TECNOLOGIA LTDA";

    const url = `https://api.mercadolibre.com/users/search?nickname=${encodeURIComponent(nickname)}`;

    const resposta = await fetch(url, {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    });

    const json = await resposta.json();

    if (!json.results || json.results.length === 0) {
      return res.status(404).json({ message: "Vendedor não encontrado" });
    }

    const sellerId = json.results[0].id;

    res.json({
      nickname,
      seller_id: sellerId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/all", async (req, res) => {
  try {
    const id_vendedor = process.env.ID_VENDEDOR;
    if (!id_vendedor) {
      return res.status(500).json({ message: "ID_VENDEDOR não configurado." });
    }

    const limit = Number(process.env.ML_LIMIT || 50);
    const maxProducts = Number(process.env.MAX_PRODUCTS || 60);
    const maxPages = Number(process.env.MAX_ML_PAGES || 3);

    const ids = [];
    let offset = 0;
    let page = 0;

    while (page < maxPages && ids.length < maxProducts) {
      const url = `https://api.mercadolibre.com/users/${id_vendedor}/items/search?limit=${limit}&offset=${offset}`;
      const dados = await mlRequest(url);

      if (!dados?.results?.length) {
        break;
      }

      ids.push(...dados.results.slice(0, maxProducts - ids.length));

      if (dados.results.length < limit) {
        break;
      }

      offset += limit;
      page += 1;
    }

    const uniqueIds = [...new Set(ids)].slice(0, maxProducts);
    if (!uniqueIds.length) {
      return res.json([]);
    }

    const batches = [];
    for (let i = 0; i < uniqueIds.length; i += 20) {
      batches.push(uniqueIds.slice(i, i + 20));
    }

    const resultados = await Promise.all(
      batches.map(async (batch) => {
        const itemsRes = await mlRequest(`https://api.mercadolibre.com/items?ids=${batch.join(",")}`);
        return Array.isArray(itemsRes) ? itemsRes : [];
      }),
    );

    const produtos = resultados.flatMap((itemsRes) =>
      itemsRes.map((item) => ({
        id: item.body?.id,
        title: item.body?.title,
        category: item.body?.category_id,
        price: item.body?.price,
        image: item.body?.pictures?.[0]?.secure_url || item.body?.thumbnail,
        quantidade: item.body?.available_quantity,
        catalogo: item.body?.catalog_listing,
        status: item.body?.status,
      })),
    );

    res.json(produtos);
  } catch (error) {
    console.error("Erro ao buscar produtos", error);
    res.status(500).json({ message: error.message || "Erro ao buscar produtos" });
  }
});

app.get("/avaliacoes", async (req, res) => {
  try {
    res.set("Cache-Control", "public, max-age=3600");
    res.json(await obterAvaliacoes());
  } catch (error) {
    console.error("Erro ao buscar avaliações do Google", error.message);
    res.status(error.status || 500).json({ message: error.message || "Erro ao buscar avaliações" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor ativo na porta ${PORT} - https://localhost:${PORT}`);
});
