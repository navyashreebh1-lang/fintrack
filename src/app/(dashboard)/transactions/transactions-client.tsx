"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CreditCard, Search, ArrowUpDown } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

import { DEMO_TRANSACTIONS } from "@/lib/constants/indian-banks";
import { subDays, format } from "date-fns";

const MOCK_TRANSACTIONS = DEMO_TRANSACTIONS.map((tx, index) => ({
  id: String(index + 1),
  name: tx.name,
  amount: tx.amount,
  date: format(subDays(new Date(), tx.days_ago), "yyyy-MM-dd"),
  category: tx.category,
  type: tx.budget_type,
  icon: tx.icon,
  pending: tx.days_ago === 1,
}));

const typeColors: Record<string, string> = {
  needs: "text-blue-500 bg-blue-500/10 border-blue-500/20",
  wants: "text-amber-500 bg-amber-500/10 border-amber-500/20",
  savings: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
  income: "text-green-500 bg-green-500/10 border-green-500/20",
};

export function TransactionsClient() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = MOCK_TRANSACTIONS.filter((tx) => {
    const matchesSearch =
      tx.name.toLowerCase().includes(search.toLowerCase()) ||
      tx.category.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "all" || tx.type === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <Card className="border-border/40 bg-card/80 backdrop-blur-sm">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <CardTitle className="text-base flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-emerald-500" />
          All Transactions
        </CardTitle>
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={filter} onValueChange={(v) => setFilter(v ?? "all")}>
            <SelectTrigger className="w-full sm:w-[130px]">
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="needs">Needs</SelectItem>
              <SelectItem value="wants">Wants</SelectItem>
              <SelectItem value="savings">Savings</SelectItem>
              <SelectItem value="income">Income</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {filtered.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-muted/50 text-lg">
                  {tx.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium">{tx.name}</p>
                    {tx.pending && (
                      <Badge variant="outline" className="text-[10px] py-0">
                        Pending
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Badge
                      variant="outline"
                      className={`text-[10px] py-0 ${typeColors[tx.type]}`}
                    >
                      {tx.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {tx.category} •{" "}
                      {new Date(tx.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </div>
              <span
                className={`text-sm font-semibold ${
                  tx.amount > 0 ? "text-emerald-500" : "text-foreground"
                }`}
              >
                {tx.amount > 0 ? "+" : ""}{formatCurrency(Math.abs(tx.amount))}
              </span>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-8 text-sm text-muted-foreground">
              No transactions found.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
