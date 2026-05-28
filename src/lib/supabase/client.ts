import { createBrowserClient } from "@supabase/ssr";
import { getPublicEnv } from "@/lib/env";

export function createClient() {
  const { supabaseUrl, supabaseAnonKey } = getPublicEnv();

  // Provide dummy values to prevent build errors when env vars are missing
  const url = supabaseUrl || "https://dummy-project.supabase.co";
  const key = supabaseAnonKey || "dummy-anon-key";

  return createBrowserClient(url, key);
}
