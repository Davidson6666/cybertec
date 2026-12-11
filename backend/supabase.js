import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config();

const URL = process.env.URL_SUPABASE;
const KEY = process.env.SUPABASE_KEY;

export const supabase = URL && KEY ? createClient(URL, KEY) : null;