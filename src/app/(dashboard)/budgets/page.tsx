import type { Metadata } from "next";
import { BudgetsClient } from "./budgets-client";

export const metadata: Metadata = {
  title: "Budgets",
  description: "Set and track your budget goals.",
};

export default function BudgetsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Budgets</h1>
        <p className="text-muted-foreground mt-1">
          Set monthly budget goals and track them against the 50/30/20 rule.
        </p>
      </div>
      <BudgetsClient />
    </div>
  );
}
