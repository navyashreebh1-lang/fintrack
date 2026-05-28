"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PiggyBank, Plus, TrendingDown, TrendingUp } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const MOCK_BUDGETS = [
  // Needs
  { category: "Rent", icon: "🏠", budget: 45000, spent: 45000, type: "needs" },
  { category: "Groceries", icon: "🛒", budget: 15000, spent: 12000, type: "needs" },
  { category: "Electricity & Water", icon: "⚡", budget: 8000, spent: 7500, type: "needs" },
  { category: "Petrol", icon: "🚗", budget: 6000, spent: 5800, type: "needs" },
  { category: "Insurance", icon: "🛡️", budget: 5000, spent: 5000, type: "needs" },
  // Wants
  { category: "Zomato & Swiggy", icon: "🍽️", budget: 12000, spent: 14000, type: "wants" },
  { category: "Movies", icon: "🎬", budget: 6000, spent: 4500, type: "wants" },
  { category: "Shopping", icon: "🛍️", budget: 10000, spent: 9000, type: "wants" },
  { category: "Travel", icon: "✈️", budget: 5000, spent: 0, type: "wants" },
  // Savings
  { category: "Emergency Fund", icon: "🐷", budget: 20000, spent: 20000, type: "savings" },
  { category: "NPS", icon: "📈", budget: 10000, spent: 10000, type: "savings" },
  { category: "Mutual Fund SIP", icon: "💎", budget: 8000, spent: 8000, type: "savings" },
];

const sections = [
  { key: "needs", label: "Needs (50%)", color: "#10b981", target: 50 },
  { key: "wants", label: "Wants (30%)", color: "#f59e0b", target: 30 },
  { key: "savings", label: "Savings (20%)", color: "#3b82f6", target: 20 },
];

export function BudgetsClient() {
  const totalIncome = 150000;

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <Card className="border-border/40 bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <PiggyBank className="h-4 w-4 text-emerald-500" />
            May 2026 Budget Overview
          </CardTitle>
          <CardDescription>
            Monthly income: {formatCurrency(totalIncome)}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {sections.map((section) => {
            const budgets = MOCK_BUDGETS.filter((b) => b.type === section.key);
            const totalBudget = budgets.reduce((s, b) => s + b.budget, 0);
            const totalSpent = budgets.reduce((s, b) => s + b.spent, 0);
            const targetAmount = (section.target / 100) * totalIncome;
            const pct = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

            return (
              <div key={section.key} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{section.label}</span>
                  <span className="text-xs text-muted-foreground">
                    {formatCurrency(totalSpent)} / {formatCurrency(totalBudget)}{" "}
                    <span className="text-muted-foreground/60">
                      (target: {formatCurrency(targetAmount)})
                    </span>
                  </span>
                </div>
                <Progress value={Math.min(pct, 100)} className="h-2" />
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Category Cards by Section */}
      {sections.map((section) => {
        const budgets = MOCK_BUDGETS.filter((b) => b.type === section.key);
        return (
          <div key={section.key} className="space-y-3">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              {section.label}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {budgets.map((b) => {
                const pct = b.budget > 0 ? (b.spent / b.budget) * 100 : 0;
                const isOver = b.spent > b.budget;
                const remaining = b.budget - b.spent;

                return (
                  <Card
                    key={b.category}
                    className="border-border/40 bg-card/80 backdrop-blur-sm hover:shadow-md transition-shadow"
                  >
                    <CardContent className="p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{b.icon}</span>
                          <span className="text-sm font-medium">{b.category}</span>
                        </div>
                        {isOver ? (
                          <Badge className="bg-red-500/10 text-red-500 border-red-500/20 text-[10px]">
                            <TrendingUp className="h-3 w-3 mr-0.5" />
                            Over
                          </Badge>
                        ) : pct >= 80 ? (
                          <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 text-[10px]">
                            Almost
                          </Badge>
                        ) : (
                          <Badge className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[10px]">
                            <TrendingDown className="h-3 w-3 mr-0.5" />
                            On Track
                          </Badge>
                        )}
                      </div>
                      <Progress value={Math.min(pct, 100)} className="h-1.5" />
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>{formatCurrency(b.spent)} spent</span>
                        <span
                          className={
                            isOver ? "text-red-500" : "text-emerald-500"
                          }
                        >
                          {isOver
                            ? `${formatCurrency(Math.abs(remaining))} over`
                            : `${formatCurrency(remaining)} left`}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
