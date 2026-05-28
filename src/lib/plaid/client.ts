import { Configuration, PlaidApi, PlaidEnvironments } from "plaid";
import { getServerEnv } from "@/lib/env";

let plaidClient: PlaidApi | null = null;

export function getPlaidClient(): PlaidApi {
  if (plaidClient) return plaidClient;

  const { plaidClientId, plaidSecret, plaidEnv } = getServerEnv();

  const configuration = new Configuration({
    basePath:
      plaidEnv === "production"
        ? PlaidEnvironments.production
        : plaidEnv === "development"
          ? PlaidEnvironments.development
          : PlaidEnvironments.sandbox,
    baseOptions: {
      headers: {
        "PLAID-CLIENT-ID": plaidClientId,
        "PLAID-SECRET": plaidSecret,
      },
    },
  });

  plaidClient = new PlaidApi(configuration);
  return plaidClient;
}
