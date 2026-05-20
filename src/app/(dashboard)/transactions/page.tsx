import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard } from "lucide-react";

export const metadata: Metadata = {
  title: "Transactions",
  description: "View and manage your transactions.",
};

export default function TransactionsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Transactions</h1>
        <p className="text-muted-foreground mt-1">
          Browse, search, and categorize your transactions.
        </p>
      </div>

      <Card className="border-border/40 bg-card/80">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-emerald-500" />
            All Transactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 rounded-lg border border-dashed border-border/60 bg-muted/20 flex items-center justify-center text-sm text-muted-foreground">
            Transaction table with filters — coming in Phase 6
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
