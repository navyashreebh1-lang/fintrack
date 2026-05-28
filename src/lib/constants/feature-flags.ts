// =============================================
// Feature Flags — centralized runtime toggles
// =============================================

/**
 * When true, the Plaid bank-linking UI is shown on the Accounts page.
 * Set NEXT_PUBLIC_ENABLE_PLAID=true in .env.local to re-enable.
 *
 * Future flags for Indian integrations (Setu, Account Aggregator)
 * can be added here.
 */
export const ENABLE_PLAID =
  process.env.NEXT_PUBLIC_ENABLE_PLAID === "true";

/**
 * Future: Setu Account Aggregator integration
 * Set NEXT_PUBLIC_ENABLE_SETU=true in .env.local when ready.
 */
export const ENABLE_SETU =
  process.env.NEXT_PUBLIC_ENABLE_SETU === "true";

/**
 * Future: Multi-currency support
 * Set NEXT_PUBLIC_ENABLE_MULTI_CURRENCY=true in .env.local when ready.
 */
export const ENABLE_MULTI_CURRENCY =
  process.env.NEXT_PUBLIC_ENABLE_MULTI_CURRENCY === "true";
