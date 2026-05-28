"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { ChevronRight } from "lucide-react";
import Image from "next/image";

interface TransactionData {
  name: string;
  amount: number;
  date: string;
  category: string;
  icon?: string;
  isCredit?: boolean;
}

interface RecentTransactionsCardProps {
  data: TransactionData[];
}

export function RecentTransactionsCard({ data }: RecentTransactionsCardProps) {
  return (
    <Card className="transition-all h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-semibold">Recent Transactions</CardTitle>
        <div className="flex items-center text-xs font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors group">
          View All
          <ChevronRight className="h-4 w-4 ml-0.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </CardHeader>
      <CardContent className="mt-4">
        <div className="space-y-4">
          {data.map((tx, i) => {
            const isCredit = tx.isCredit || tx.amount < 0; // If amount is negative, it's an income (in our current logic) or if explicitly marked
            const displayAmount = Math.abs(tx.amount);
            
            return (
              <div
                key={i}
                className="flex items-center justify-between py-1"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-muted/80 backdrop-blur-sm border border-border/40 text-lg shadow-sm">
                    {tx.icon || "💳"}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{tx.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {tx.category}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`text-sm font-bold ${
                      isCredit
                        ? "text-emerald-500"
                        : "text-red-500"
                    }`}
                  >
                    {isCredit ? "+" : "-"}
                    {formatCurrency(displayAmount)}
                  </span>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{tx.date}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
