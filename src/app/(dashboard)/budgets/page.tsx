import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart } from "lucide-react";

export const metadata: Metadata = {
  title: "Budgets",
  description: "Manage your budgets with the 50/30/20 rule.",
};

export default function BudgetsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Budgets</h1>
        <p className="text-muted-foreground mt-1">
          Allocate funds using the 50/30/20 rule — Needs, Wants, and Savings.
        </p>
      </div>

      <Card className="border-border/40 bg-card/80">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <PieChart className="h-4 w-4 text-emerald-500" />
            Budget Categories
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 rounded-lg border border-dashed border-border/60 bg-muted/20 flex items-center justify-center text-sm text-muted-foreground">
            Budget management UI — coming in Phase 6
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
