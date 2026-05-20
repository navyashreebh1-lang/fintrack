// =============================================
// Type definitions for Expense Tracker SaaS
// =============================================

// ---- Database Row Types ----

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  subscription_tier: SubscriptionTier;
  stripe_customer_id: string | null;
  created_at: string;
  updated_at: string;
}

export type SubscriptionTier = "free" | "premium";

export interface Account {
  id: string;
  user_id: string;
  plaid_account_id: string | null;
  plaid_item_id: string | null;
  name: string;
  official_name: string | null;
  type: AccountType;
  subtype: string | null;
  current_balance: number;
  available_balance: number | null;
  currency_code: string;
  mask: string | null;
  last_synced_at: string | null;
  created_at: string;
}

export type AccountType = "checking" | "savings" | "credit" | "investment" | "other";

export interface Category {
  id: string;
  user_id: string;
  name: string;
  icon: string;
  color: string;
  budget_type: BudgetType;
  is_system: boolean;
  created_at: string;
}

export type BudgetType = "needs" | "wants" | "savings";

export interface Budget {
  id: string;
  user_id: string;
  category_id: string;
  amount: number;
  period: BudgetPeriod;
  month: number;
  year: number;
  created_at: string;
  updated_at: string;
}

export type BudgetPeriod = "monthly" | "weekly" | "yearly";

export interface Transaction {
  id: string;
  user_id: string;
  account_id: string | null;
  category_id: string | null;
  plaid_transaction_id: string | null;
  name: string;
  merchant_name: string | null;
  amount: number;
  currency_code: string;
  date: string;
  pending: boolean;
  payment_channel: string | null;
  plaid_categories: string[] | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface PlaidItem {
  id: string;
  user_id: string;
  plaid_item_id: string;
  access_token: string; // Server-side only — never expose to client
  institution_id: string | null;
  institution_name: string | null;
  cursor: string | null;
  status: PlaidItemStatus;
  created_at: string;
  updated_at: string;
}

export type PlaidItemStatus = "active" | "error" | "disconnected";

export interface AiConversation {
  id: string;
  user_id: string;
  messages: AiMessage[];
  summary: string | null;
  created_at: string;
  updated_at: string;
}

export interface AiMessage {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

// ---- Dashboard Aggregation Types ----

export interface MonthlySpending {
  month: string;
  total: number;
  needs: number;
  wants: number;
  savings: number;
}

export interface CategoryBreakdown {
  category: string;
  icon: string;
  color: string;
  amount: number;
  percentage: number;
  budget_type: BudgetType;
}

export interface NetWorthSnapshot {
  date: string;
  total: number;
  checking: number;
  savings: number;
  investment: number;
  credit: number;
}

export interface SavingsRatePoint {
  month: string;
  income: number;
  expenses: number;
  rate: number;
}

export interface BudgetProgress {
  category_id: string;
  category_name: string;
  icon: string;
  color: string;
  budget_type: BudgetType;
  budgeted: number;
  spent: number;
  remaining: number;
  percentage: number;
}

// ---- 50/30/20 Rule Types ----

export interface BudgetRuleAnalysis {
  needs: BudgetRuleSegment;
  wants: BudgetRuleSegment;
  savings: BudgetRuleSegment;
  totalIncome: number;
  totalSpending: number;
}

export interface BudgetRuleSegment {
  target_percentage: number;
  actual_percentage: number;
  target_amount: number;
  actual_amount: number;
  difference: number;
  status: "under" | "on_track" | "over";
}
