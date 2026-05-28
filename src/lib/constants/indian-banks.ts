// =============================================
// Indian Banking Constants & Demo Data Templates
// =============================================

export interface IndianBank {
  id: string;
  name: string;
  shortName: string;
  color: string;        // Brand color for UI accents
  bgColor: string;      // Light background tint
  ifscPrefix: string;   // First 4 chars of IFSC
  logoEmoji: string;    // Fallback when no SVG logo available
}

export const INDIAN_BANKS: IndianBank[] = [
  {
    id: "hdfc",
    name: "HDFC Bank",
    shortName: "HDFC",
    color: "#004B87",
    bgColor: "rgba(0,75,135,0.1)",
    ifscPrefix: "HDFC",
    logoEmoji: "🏦",
  },
  {
    id: "sbi",
    name: "State Bank of India",
    shortName: "SBI",
    color: "#22409A",
    bgColor: "rgba(34,64,154,0.1)",
    ifscPrefix: "SBIN",
    logoEmoji: "🏛️",
  },
  {
    id: "icici",
    name: "ICICI Bank",
    shortName: "ICICI",
    color: "#F58220",
    bgColor: "rgba(245,130,32,0.1)",
    ifscPrefix: "ICIC",
    logoEmoji: "🔶",
  },
  {
    id: "axis",
    name: "Axis Bank",
    shortName: "Axis",
    color: "#97144D",
    bgColor: "rgba(151,20,77,0.1)",
    ifscPrefix: "UTIB",
    logoEmoji: "🟣",
  },
  {
    id: "kotak",
    name: "Kotak Mahindra Bank",
    shortName: "Kotak",
    color: "#ED1C24",
    bgColor: "rgba(237,28,36,0.1)",
    ifscPrefix: "KKBK",
    logoEmoji: "🔴",
  },
  {
    id: "other",
    name: "Other Bank",
    shortName: "Other",
    color: "#6366f1",
    bgColor: "rgba(99,102,241,0.1)",
    ifscPrefix: "",
    logoEmoji: "🏦",
  },
];

// Indian-specific account types
export const INDIAN_ACCOUNT_TYPES = [
  { value: "savings", label: "Savings Account" },
  { value: "checking", label: "Current / Salary Account" },
  { value: "credit", label: "Credit Card" },
  { value: "investment", label: "Demat / Mutual Fund" },
  { value: "other", label: "Fixed Deposit / PPF / Other" },
] as const;

// ---- Demo Data Templates ----

export interface DemoAccount {
  name: string;
  type: "savings" | "checking" | "credit" | "investment" | "other";
  current_balance: number;
  mask: string;
  institution: string;
  bankId: string;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    name: "HDFC Savings Account",
    type: "savings",
    current_balance: 127500,
    mask: "4821",
    institution: "HDFC Bank",
    bankId: "hdfc",
  },
  {
    name: "SBI Salary Account",
    type: "checking",
    current_balance: 45200,
    mask: "7193",
    institution: "State Bank of India",
    bankId: "sbi",
  },
  {
    name: "ICICI Amazon Pay Credit Card",
    type: "credit",
    current_balance: -18750,
    mask: "3301",
    institution: "ICICI Bank",
    bankId: "icici",
  },
  {
    name: "Kotak Fixed Deposit",
    type: "other",
    current_balance: 200000,
    mask: "9012",
    institution: "Kotak Mahindra Bank",
    bankId: "kotak",
  },
  {
    name: "Axis Demat Account",
    type: "investment",
    current_balance: 340000,
    mask: "5567",
    institution: "Axis Bank",
    bankId: "axis",
  },
];

export interface DemoTransaction {
  name: string;
  merchant_name: string | null;
  amount: number;       // negative = expense, positive = income
  category: string;
  budget_type: "needs" | "wants" | "savings";
  icon: string;
  days_ago: number;     // relative offset from today
}

export const DEMO_TRANSACTIONS: DemoTransaction[] = [
  // --- Income ---
  { name: "Salary Credit - May", merchant_name: null, amount: 75000, category: "Income", budget_type: "needs", icon: "💰", days_ago: 12 },
  { name: "Freelance Payment", merchant_name: null, amount: 15000, category: "Income", budget_type: "savings", icon: "💼", days_ago: 5 },

  // --- Needs ---
  { name: "Rent Payment", merchant_name: null, amount: -25000, category: "Rent", budget_type: "needs", icon: "🏠", days_ago: 1 },
  { name: "Blinkit Groceries", merchant_name: "Blinkit", amount: -1850, category: "Groceries", budget_type: "needs", icon: "🛒", days_ago: 2 },
  { name: "BigBasket Order", merchant_name: "BigBasket", amount: -2340, category: "Groceries", budget_type: "needs", icon: "🥬", days_ago: 8 },
  { name: "Bescom Electricity", merchant_name: "BESCOM", amount: -1450, category: "Utilities", budget_type: "needs", icon: "⚡", days_ago: 15 },
  { name: "Jio Recharge", merchant_name: "Jio", amount: -399, category: "Utilities", budget_type: "needs", icon: "📱", days_ago: 20 },
  { name: "Uber Ride", merchant_name: "Uber", amount: -320, category: "Transport", budget_type: "needs", icon: "🚗", days_ago: 3 },
  { name: "Ola Auto", merchant_name: "Ola", amount: -180, category: "Transport", budget_type: "needs", icon: "🛺", days_ago: 6 },
  { name: "Rapido Bike", merchant_name: "Rapido", amount: -95, category: "Transport", budget_type: "needs", icon: "🏍️", days_ago: 10 },
  { name: "Apollo Pharmacy", merchant_name: "Apollo", amount: -650, category: "Health", budget_type: "needs", icon: "💊", days_ago: 14 },
  { name: "Cult.fit Membership", merchant_name: "Cult.fit", amount: -1499, category: "Health", budget_type: "needs", icon: "💪", days_ago: 25 },
  { name: "Indian Oil Petrol", merchant_name: "Indian Oil", amount: -2500, category: "Transport", budget_type: "needs", icon: "⛽", days_ago: 7 },

  // --- Wants ---
  { name: "Swiggy Order", merchant_name: "Swiggy", amount: -450, category: "Dining Out", budget_type: "wants", icon: "🍕", days_ago: 1 },
  { name: "Zomato Order", merchant_name: "Zomato", amount: -680, category: "Dining Out", budget_type: "wants", icon: "🍔", days_ago: 4 },
  { name: "Starbucks Coffee", merchant_name: "Starbucks", amount: -520, category: "Dining Out", budget_type: "wants", icon: "☕", days_ago: 9 },
  { name: "Netflix Subscription", merchant_name: "Netflix", amount: -649, category: "Entertainment", budget_type: "wants", icon: "🎬", days_ago: 18 },
  { name: "Spotify Premium", merchant_name: "Spotify", amount: -119, category: "Entertainment", budget_type: "wants", icon: "🎵", days_ago: 22 },
  { name: "Amazon Shopping", merchant_name: "Amazon", amount: -3499, category: "Shopping", budget_type: "wants", icon: "📦", days_ago: 11 },
  { name: "Myntra Order", merchant_name: "Myntra", amount: -2340, category: "Shopping", budget_type: "wants", icon: "👕", days_ago: 16 },
  { name: "Flipkart Electronics", merchant_name: "Flipkart", amount: -4999, category: "Shopping", budget_type: "wants", icon: "🔌", days_ago: 21 },
  { name: "PVR Movie Tickets", merchant_name: "PVR", amount: -800, category: "Entertainment", budget_type: "wants", icon: "🎥", days_ago: 13 },

  // --- Savings ---
  { name: "Zerodha Coin SIP", merchant_name: "Zerodha", amount: -5000, category: "Investments", budget_type: "savings", icon: "📈", days_ago: 5 },
  { name: "PPF Deposit", merchant_name: null, amount: -5000, category: "Investments", budget_type: "savings", icon: "🏦", days_ago: 10 },
  { name: "Emergency Fund Transfer", merchant_name: null, amount: -3000, category: "Savings", budget_type: "savings", icon: "🛡️", days_ago: 15 },

  // --- Older transactions for trend data ---
  { name: "Salary Credit - Apr", merchant_name: null, amount: 75000, category: "Income", budget_type: "needs", icon: "💰", days_ago: 42 },
  { name: "Rent Payment - Apr", merchant_name: null, amount: -25000, category: "Rent", budget_type: "needs", icon: "🏠", days_ago: 31 },
  { name: "Swiggy Order", merchant_name: "Swiggy", amount: -380, category: "Dining Out", budget_type: "wants", icon: "🍕", days_ago: 35 },
  { name: "Zerodha Coin SIP - Apr", merchant_name: "Zerodha", amount: -5000, category: "Investments", budget_type: "savings", icon: "📈", days_ago: 36 },
  { name: "BigBasket Order", merchant_name: "BigBasket", amount: -1890, category: "Groceries", budget_type: "needs", icon: "🥬", days_ago: 40 },
  { name: "Ola Auto", merchant_name: "Ola", amount: -210, category: "Transport", budget_type: "needs", icon: "🛺", days_ago: 38 },
  { name: "Amazon Prime Annual", merchant_name: "Amazon", amount: -1499, category: "Entertainment", budget_type: "wants", icon: "📦", days_ago: 45 },
];

// ---- CSV Column Templates ----

export interface CsvColumnMapping {
  date: string;
  description: string;
  amount: string;
  debit?: string;
  credit?: string;
  balance?: string;
}

/**
 * Known column header patterns for popular Indian bank CSV exports.
 * The parser tries to match these automatically but falls back
 * to manual column mapping if none match.
 */
export const CSV_BANK_PATTERNS: Record<string, CsvColumnMapping> = {
  hdfc: {
    date: "Date",
    description: "Narration",
    debit: "Withdrawal Amt.",
    credit: "Deposit Amt.",
    balance: "Closing Balance",
    amount: "",
  },
  sbi: {
    date: "Txn Date",
    description: "Description",
    debit: "Debit",
    credit: "Credit",
    balance: "Balance",
    amount: "",
  },
  icici: {
    date: "Transaction Date",
    description: "Transaction Remarks",
    debit: "Withdrawal Amount (INR )",
    credit: "Deposit Amount (INR )",
    balance: "Balance (INR )",
    amount: "",
  },
  generic: {
    date: "date",
    description: "description",
    amount: "amount",
  },
};

// Template CSV for user downloads
export const CSV_TEMPLATE_HEADER = "date,description,amount,category,notes";
export const CSV_TEMPLATE_ROWS = [
  "2026-05-01,Swiggy Order,-450,Dining Out,Dinner",
  "2026-05-02,Salary Credit,75000,Income,May salary",
  "2026-05-03,Uber Ride,-320,Transport,Office commute",
  "2026-05-04,Zerodha SIP,-5000,Investments,Monthly SIP",
].join("\n");

export const CSV_TEMPLATE = `${CSV_TEMPLATE_HEADER}\n${CSV_TEMPLATE_ROWS}`;
