import { z } from "zod";

// =============================================
// Zod Validation Schemas for API mutations
// =============================================

// ---- Auth Schemas ----

export const signupSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export const verifyOtpSchema = z.object({
  email: z.string().email(),
  token: z.string().length(6, "Verification code must be 6 digits"),
});

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

// ---- Account Schemas ----

export const createAccountSchema = z.object({
  name: z.string().min(1, "Account name is required").max(100),
  type: z.enum(["checking", "savings", "credit", "investment", "other"]),
  currentBalance: z.number().default(0),
  currencyCode: z.string().length(3).default("INR"),
});

// ---- Category Schemas ----

export const createCategorySchema = z.object({
  name: z.string().min(1, "Category name is required").max(50),
  icon: z.string().min(1).max(20),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Must be a valid hex color"),
  budgetType: z.enum(["needs", "wants", "savings"]),
});

export const updateCategorySchema = createCategorySchema.partial();

// ---- Budget Schemas ----

export const createBudgetSchema = z.object({
  categoryId: z.string().uuid(),
  amount: z.number().positive("Budget amount must be positive"),
  period: z.enum(["monthly", "weekly", "yearly"]).default("monthly"),
  month: z.number().int().min(1).max(12),
  year: z.number().int().min(2020).max(2100),
});

export const updateBudgetSchema = z.object({
  amount: z.number().positive("Budget amount must be positive"),
});

// ---- Transaction Schemas ----

export const createTransactionSchema = z.object({
  accountId: z.string().uuid().nullable().optional(),
  categoryId: z.string().uuid().nullable().optional(),
  name: z.string().min(1, "Transaction name is required").max(200),
  merchantName: z.string().max(200).nullable().optional(),
  amount: z.number(),
  currencyCode: z.string().length(3).default("INR"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Must be YYYY-MM-DD format"),
  notes: z.string().max(500).nullable().optional(),
});

export const updateTransactionSchema = createTransactionSchema.partial();

// ---- Plaid Schemas ----

export const exchangePlaidTokenSchema = z.object({
  publicToken: z.string().min(1),
  institutionId: z.string().min(1),
  institutionName: z.string().min(1),
});


// ---- CSV Import Schemas ----

export const csvTransactionRowSchema = z.object({
  name: z.string().min(1, "Transaction name is required").max(200),
  merchantName: z.string().max(200).nullable().optional(),
  amount: z.number(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Must be YYYY-MM-DD format"),
  category: z.string().max(100).nullable().optional(),
  notes: z.string().max(500).nullable().optional(),
});

export const csvImportSchema = z.object({
  accountId: z.string().uuid().nullable().optional(),
  transactions: z.array(csvTransactionRowSchema).min(1, "At least one transaction is required").max(500, "Maximum 500 transactions per import"),
});

// ---- Seed Demo Schemas ----

export const seedDemoSchema = z.object({
  action: z.enum(["seed", "clear"]),
});

// ---- AI Chat Schemas ----

export const chatMessageSchema = z.object({
  message: z.string().min(1, "Message cannot be empty").max(2000),
  conversationId: z.string().uuid().nullable().optional(),
});

// ---- Type exports derived from schemas ----

export type SignupInput = z.infer<typeof signupSchema>;
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateAccountInput = z.infer<typeof createAccountSchema>;
export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
export type CreateBudgetInput = z.infer<typeof createBudgetSchema>;
export type UpdateBudgetInput = z.infer<typeof updateBudgetSchema>;
export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;
export type UpdateTransactionInput = z.infer<typeof updateTransactionSchema>;
export type ExchangePlaidTokenInput = z.infer<typeof exchangePlaidTokenSchema>;

export type CsvTransactionRow = z.infer<typeof csvTransactionRowSchema>;
export type CsvImportInput = z.infer<typeof csvImportSchema>;
export type SeedDemoInput = z.infer<typeof seedDemoSchema>;
export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
