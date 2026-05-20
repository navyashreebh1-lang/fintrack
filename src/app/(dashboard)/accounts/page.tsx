import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Landmark } from "lucide-react";

export const metadata: Metadata = {
  title: "Accounts",
  description: "Manage your connected bank accounts.",
};

export default function AccountsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Accounts</h1>
        <p className="text-muted-foreground mt-1">
          Connect and manage your bank accounts via Plaid.
        </p>
      </div>

      <Card className="border-border/40 bg-card/80">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Landmark className="h-4 w-4 text-emerald-500" />
            Connected Accounts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 rounded-lg border border-dashed border-border/60 bg-muted/20 flex items-center justify-center text-sm text-muted-foreground">
            Plaid Link integration — coming in Phase 5
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
