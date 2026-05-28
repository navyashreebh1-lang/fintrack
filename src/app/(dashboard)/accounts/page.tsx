import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Landmark, Wallet } from "lucide-react";
import { AccountsClient } from "./accounts-client";

export const metadata: Metadata = {
  title: "Accounts",
  description: "Manage your connected bank accounts.",
};

export default function AccountsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Accounts</h1>
          <p className="text-muted-foreground mt-1">
            Add and manage your bank accounts.
          </p>
        </div>
      </div>

      <AccountsClient />
    </div>
  );
}
