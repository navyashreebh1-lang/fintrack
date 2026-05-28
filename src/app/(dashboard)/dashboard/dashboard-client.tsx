"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  PiggyBank,
  TrendingUp,
  Wallet,
  CreditCard,
  Sparkles
} from "lucide-react";
import { SpendingChart } from "@/components/dashboard/spending-chart";
import { BudgetRuleCard } from "@/components/dashboard/budget-rule-card";
import { StatCard } from "@/components/dashboard/stat-card";
import { AiInsightCard } from "@/components/dashboard/ai-insight-card";
import { TopCategoriesCard } from "@/components/dashboard/top-categories-card";
import { RecentTransactionsCard } from "@/components/dashboard/recent-transactions-card";
import { format, subMonths, isSameMonth } from "date-fns";
import { formatCurrency } from "@/lib/utils";
import { OnboardingFlow } from "@/components/onboarding/onboarding-flow";

// ---- Types ----
type Account = {
  id: string;
  name: string;
  current_balance: number;
  type: string;
};

type Category = {
  name: string;
  icon: string;
  color: string;
  budget_type: string;
};

type Transaction = {
  id: string;
  name: string;
  amount: number;
  date: string;
  categories?: Category | null;
};

// ---- Mock Data (Realistic Indian Examples) ----
const MOCK_MONTHLY_SPENDING = [
  { month: "Jan", needs: 35000, wants: 20000, savings: 20000 },
  { month: "Feb", needs: 36500, wants: 18500, savings: 20000 },
  { month: "Mar", needs: 34000, wants: 22000, savings: 19000 },
  { month: "Apr", needs: 38000, wants: 15000, savings: 22000 },
  { month: "May", needs: 35500, wants: 21000, savings: 18500 },
  { month: "Jun", needs: 37000, wants: 19000, savings: 19000 },
];

const MOCK_CATEGORY_DATA = [
  { name: "Rent", value: 25000, color: "#3b82f6" },
  { name: "Groceries (Blinkit)", value: 8500, color: "#10b981" },
  { name: "Transport (Uber/Ola)", value: 4500, color: "#6366f1" },
  { name: "Zomato & Swiggy", value: 6500, color: "#f43f5e" },
  { name: "Entertainment (Netflix)", value: 1500, color: "#8b5cf6" },
  { name: "Shopping", value: 5000, color: "#ec4899" },
  { name: "SIP & Savings", value: 20000, color: "#14b8a6" },
  { name: "Electricity Bill", value: 2500, color: "#f59e0b" },
];

const MOCK_NET_WORTH = [
  { month: "Jan", total: 450000 },
  { month: "Feb", total: 470000 },
  { month: "Mar", total: 489000 },
  { month: "Apr", total: 511000 },
  { month: "May", total: 529500 },
  { month: "Jun", total: 548500 },
];

const MOCK_BUDGET_RULE = [
  { label: "Needs", target: 50, actual: 37000, color: "#10b981" },
  { label: "Wants", target: 30, actual: 19000, color: "#f59e0b" },
  { label: "Savings", target: 20, actual: 19000, color: "#3b82f6" },
];

import { DEMO_TRANSACTIONS } from "@/lib/constants/indian-banks";
import { subDays } from "date-fns";

const MOCK_TRANSACTIONS = DEMO_TRANSACTIONS.slice(0, 5).map(tx => ({
  name: tx.name,
  amount: tx.amount,
  date: format(subDays(new Date(), tx.days_ago), "MMM dd"),
  category: tx.category,
  icon: tx.icon,
}));

export function DashboardClient({ accounts, transactions }: { accounts: Account[], transactions: Transaction[] }) {
  // Aggregate Stats
  const totalBalance = accounts.reduce((sum, a) => sum + (a.current_balance || 0), 0);
  const currentMonth = new Date();
  const currentMonthTransactions = transactions.filter(t => isSameMonth(new Date(t.date), currentMonth));
  
  // Plaid amounts: positive = expense, negative = income
  const monthlyIncome = currentMonthTransactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    
  const monthlyExpenses = currentMonthTransactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const displayTotalBalance = totalBalance > 0 ? totalBalance : 800000;
  const displayMonthlyIncome = monthlyIncome > 0 ? monthlyIncome : 150000;
  const displayMonthlyExpenses = monthlyExpenses > 0 ? monthlyExpenses : 50000;

  const savingsRate = displayMonthlyIncome > 0 ? ((displayMonthlyIncome - displayMonthlyExpenses) / displayMonthlyIncome) * 100 : 0;

  const stats: Array<{
    label: string;
    value: string;
    change: string;
    positive: boolean;
    icon: React.ReactNode;
    colorTheme: "emerald" | "blue" | "rose" | "purple";
    data: number[];
  }> = [
    {
      label: "Total Balance",
      value: formatCurrency(displayTotalBalance),
      change: "12.5%",
      positive: true,
      icon: <Wallet className="h-5 w-5" />,
      colorTheme: "emerald",
      data: [1200, 1400, 1300, 1500, 1800, 2400],
    },
    {
      label: "Monthly Income",
      value: formatCurrency(displayMonthlyIncome),
      change: "8.4%",
      positive: true,
      icon: <DollarSign className="h-5 w-5" />,
      colorTheme: "blue",
      data: [800, 900, 1100, 1050, 1200, 1500],
    },
    {
      label: "Monthly Expenses",
      value: formatCurrency(displayMonthlyExpenses),
      change: "5.2%",
      positive: false,
      icon: <TrendingUp className="h-5 w-5" />,
      colorTheme: "rose",
      data: [600, 500, 700, 650, 800, 750],
    },
    {
      label: "Health Score",
      value: savingsRate > 20 ? "82 / 100" : savingsRate > 0 ? "65 / 100" : "40 / 100",
      change: savingsRate > 20 ? "Good" : "Warning",
      positive: savingsRate > 0,
      icon: <Sparkles className="h-5 w-5" />,
      colorTheme: "purple",
      data: [60, 65, 62, 70, 75, 82],
    },
  ];

  // Aggregate Category Data
  const categoryMap = new Map<string, { name: string; value: number; color: string }>();
  currentMonthTransactions.filter(t => t.amount > 0).forEach(t => {
    const catName = t.categories?.name || "Uncategorized";
    const color = t.categories?.color || "#94a3b8";
    if (categoryMap.has(catName)) {
      categoryMap.get(catName)!.value += t.amount;
    } else {
      categoryMap.set(catName, { name: catName, value: t.amount, color });
    }
  });
  const liveCategoryData = Array.from(categoryMap.values());
  const displayCategoryData = liveCategoryData.length > 0 ? liveCategoryData : MOCK_CATEGORY_DATA;

  // Aggregate Budget Rule Data
  let needs = 0;
  let wants = 0;
  let savings = 0;
  
  currentMonthTransactions.filter(t => t.amount > 0).forEach(t => {
    const type = t.categories?.budget_type || "wants";
    if (type === "needs") needs += t.amount;
    if (type === "wants") wants += t.amount;
    if (type === "savings") savings += t.amount;
  });
  
  const liveBudgetRule = [
    { label: "Needs", target: 50, actual: needs, color: "#10b981" },
    { label: "Wants", target: 30, actual: wants, color: "#f59e0b" },
    { label: "Savings", target: 20, actual: savings, color: "#3b82f6" },
  ];
  const displayBudgetRule = (needs > 0 || wants > 0) ? liveBudgetRule : MOCK_BUDGET_RULE;
  const displayIncome = monthlyIncome > 0 ? monthlyIncome : 150000;

  // Monthly Spending trend (last 6 months)
  const monthlySpending = [];
  for (let i = 5; i >= 0; i--) {
    const d = subMonths(new Date(), i);
    const monthTx = transactions.filter(t => isSameMonth(new Date(t.date), d));
    
    let mNeeds = 0, mWants = 0, mSavings = 0;
    monthTx.filter(t => t.amount > 0).forEach(t => {
      const type = t.categories?.budget_type || "wants";
      if (type === "needs") mNeeds += t.amount;
      if (type === "wants") mWants += t.amount;
      if (type === "savings") mSavings += t.amount;
    });
    
    monthlySpending.push({
      month: format(d, "MMM"),
      needs: mNeeds,
      wants: mWants,
      savings: mSavings
    });
  }
  const displayMonthlySpending = transactions.length > 0 ? monthlySpending : MOCK_MONTHLY_SPENDING;

  // Net Worth trend (simplified for now as just total balance)
  const displayNetWorth = transactions.length > 0 ? [
    { month: format(new Date(), "MMM"), total: totalBalance }
  ] : MOCK_NET_WORTH;

  // Recent Transactions mapping
  const displayTransactions = transactions.length > 0 
    ? transactions.slice(0, 5).map(t => ({
        name: t.name,
        // Plaid expense is positive, we want it to be negative for UI
        amount: t.amount * -1,
        date: format(new Date(t.date), "MMM dd"),
        category: t.categories?.name || "Uncategorized",
        icon: t.categories?.icon || "🏷️",
      }))
    : MOCK_TRANSACTIONS;
  return (
    <div className="space-y-5 md:space-y-8">
      <OnboardingFlow hasData={accounts.length > 0 || transactions.length > 0} />
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
            Dashboard <span className="text-2xl">👋</span>
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Here's what's happening with your finances today.
          </p>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Quick actions that would normally be in a top nav */}
          <div className="hidden md:flex items-center gap-2 mr-2">
            <div className="relative">
              <Sparkles className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="h-9 w-64 rounded-md border border-border/40 bg-card/40 pl-9 pr-12 text-sm backdrop-blur-xl focus:outline-none focus:ring-1 focus:ring-ring"
              />
              <div className="absolute right-2 top-2 flex items-center gap-1">
                <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border border-border/40 bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                  <span className="text-xs">⌘</span>K
                </kbd>
              </div>
            </div>
            <div className="flex items-center justify-center h-9 w-9 rounded-md border border-border/40 bg-card/40 backdrop-blur-xl text-muted-foreground hover:text-foreground cursor-pointer transition-colors relative">
              <span className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-emerald-500 rounded-full" />
              <span className="text-sm">🔔</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between px-3 py-1.5 rounded-md border border-border/40 bg-card/40 backdrop-blur-xl cursor-pointer hover:bg-card/60 transition-colors">
            <span className="text-sm flex items-center gap-2">
              <span className="text-muted-foreground">📅</span>
              This Month
            </span>
            <span className="text-muted-foreground ml-2 text-xs">▼</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        {stats.map((stat, i) => (
          <StatCard
            key={i}
            label={stat.label}
            value={stat.value}
            change={stat.change}
            positive={stat.positive}
            icon={stat.icon}
            data={stat.data}
            colorTheme={stat.colorTheme}
          />
        ))}
      </div>

      {/* Charts Row 1: Spending + Budget Rule */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-2">
          <SpendingChart data={displayMonthlySpending} />
        </div>
        <div className="lg:col-span-1">
          <BudgetRuleCard data={displayBudgetRule} totalIncome={displayIncome} />
        </div>
      </div>

      {/* Charts Row 2: AI Insight + Transactions + Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-1">
          <AiInsightCard />
        </div>
        <div className="lg:col-span-1">
          <RecentTransactionsCard data={displayTransactions} />
        </div>
        <div className="lg:col-span-1">
          <TopCategoriesCard data={displayCategoryData} />
        </div>
      </div>
    </div>
  );
}
