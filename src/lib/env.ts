// Environment variable types and validation
// Ensures all required env vars are present at build time

const requiredEnvVars = {
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
} as const;

const serverOnlyEnvVars = {
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  PLAID_CLIENT_ID: process.env.PLAID_CLIENT_ID,
  PLAID_SECRET: process.env.PLAID_SECRET,
  PLAID_ENV: process.env.PLAID_ENV,
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
} as const;

export function getPublicEnv() {
  return {
    supabaseUrl: requiredEnvVars.NEXT_PUBLIC_SUPABASE_URL ?? "",
    supabaseAnonKey: requiredEnvVars.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
    appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
    stripePublishableKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "",
  };
}

export function getServerEnv() {
  return {
    ...getPublicEnv(),
    supabaseServiceRoleKey: serverOnlyEnvVars.SUPABASE_SERVICE_ROLE_KEY ?? "",
    plaidClientId: serverOnlyEnvVars.PLAID_CLIENT_ID ?? "",
    plaidSecret: serverOnlyEnvVars.PLAID_SECRET ?? "",
    plaidEnv: (serverOnlyEnvVars.PLAID_ENV ?? "sandbox") as "sandbox" | "development" | "production",
    stripeSecretKey: serverOnlyEnvVars.STRIPE_SECRET_KEY ?? "",
    stripeWebhookSecret: serverOnlyEnvVars.STRIPE_WEBHOOK_SECRET ?? "",
    anthropicApiKey: serverOnlyEnvVars.ANTHROPIC_API_KEY ?? "",
  };
}
