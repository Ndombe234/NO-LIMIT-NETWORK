import { createClient } from "@supabase/supabase-js";

const environment = import.meta.env || {};
const deployedDefaults = environment.PROD
  ? {
      url: "https://lhucctcndriwonpxewqa.supabase.co",
      publishableKey: "sb_publishable_EGbPNFzSkSqcxFspH7Y-gA_QZP256Y3"
    }
  : {};

const projectUrl = String(environment.VITE_SUPABASE_URL || deployedDefaults.url || "").trim();
const publishableKey = String(environment.VITE_SUPABASE_PUBLISHABLE_KEY || deployedDefaults.publishableKey || "").trim();

export const isSupabaseConfigured = Boolean(
  projectUrl &&
  publishableKey &&
  environment.VITE_NLMN_DISABLE_CLOUD !== "true"
);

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
