import type { Metadata } from "next";
import { TransactionsClient } from "./transactions-client";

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
          View, search, and categorize your transactions.
        </p>
      </div>
      <TransactionsClient />
    </div>
  );
}
