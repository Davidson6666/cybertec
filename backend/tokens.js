import { supabase } from "./supabase.js";

export async function pegarToken() {
  if (!supabase) {
    return {
      access_token: process.env.ML_ACCESS_TOKEN || "",
      refresh_token: process.env.ML_REFRESH_TOKEN || "",
    };
  }

  let result;
  try {
    result = await supabase.from("Api").select("*").single();
  } catch (error) {
    const cause = error.cause?.code || error.cause?.message || error.message;
    throw new Error(`Falha de conexão com o Supabase: ${cause}`);
  }

  const { data, error } = result;

  if (error) {
    if (error.code === "PGRST116") {
      return {
        access_token: process.env.ML_ACCESS_TOKEN || "",
        refresh_token: process.env.ML_REFRESH_TOKEN || "",
      };
    }
    const cause = error.cause?.code || error.cause?.message || error.message;
    throw new Error(`Falha de conexão com o Supabase: ${cause}`);
  }

  return {
    access_token: data.access_token || data.acess_token || process.env.ML_ACCESS_TOKEN || "",
    refresh_token: data.refresh_token || process.env.ML_REFRESH_TOKEN || "",
  };
}

export async function updateToken(acess, refresh) {
  if (acess === "" || refresh === "") {
    console.log("nenhuma informação foi retornada");
    return null;
  }

  if (!supabase) {
    return null;
  }

  try {
    const { error } = await supabase
      .from("Api")
      .update({
        refresh_token: `${refresh}`,
        acess_token: `${acess}`,
      })
      .eq("id", 1);

    if (error) throw error;
  } catch (error) {
    console.log(error, " erro na hora de atualizar os dados, verifique seu banco de dados e tente novamente");
  }
}