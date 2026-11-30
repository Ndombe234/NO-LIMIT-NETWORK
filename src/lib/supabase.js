import { createClient } from "@supabase/supabase-js";

const environment = import.meta.env || {};
const projectUrl = String(environment.VITE_SUPABASE_URL || "").trim();
const publishableKey = String(environment.VITE_SUPABASE_PUBLISHABLE_KEY || "").trim();

export const isSupabaseConfigured = Boolean(projectUrl && publishableKey);

let client;

export function getSupabaseClient() {
  if (!isSupabaseConfigured) return null;
  if (!client) {
    client = createClient(projectUrl, publishableKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
        flowType: "pkce"
      }
    });
  }
  return client;
}
