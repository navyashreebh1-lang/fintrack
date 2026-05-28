"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Landmark, ShieldCheck, ArrowRight } from "lucide-react";
import { ENABLE_PLAID } from "@/lib/constants/feature-flags";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { PlaidLinkButton } from "@/components/dashboard/plaid-link-button";
import { AccountCard } from "@/components/dashboard/account-card";
import { DEMO_ACCOUNTS } from "@/lib/constants/indian-banks";


export function AccountsClient() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="space-y-6">
      {/* Connect new account */}
      <Card className="border-border/40 bg-card/80 backdrop-blur-sm">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <Landmark className="h-4 w-4 text-emerald-500" />
              Connected Accounts
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              {ENABLE_PLAID 
                ? "Securely link your bank accounts for automatic transaction sync."
                : "Add and manage your bank accounts."}
            </p>
          </div>
          {ENABLE_PLAID ? (
            <PlaidLinkButton
              onSuccess={() => setRefreshKey((k) => k + 1)}
            />
          ) : (
            <Button
              onClick={() => toast.info("Manual account addition coming soon")}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/25"
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Account
            </Button>
          )}
        </CardHeader>
        <CardContent className="space-y-3">
          {DEMO_ACCOUNTS.map((account) => (
            <AccountCard 
              key={account.mask} 
              name={account.name}
              type={account.type}
              balance={account.current_balance}
              mask={account.mask}
              institution={account.institution}
              bankId={account.bankId}
              lastSynced={new Date().toISOString()}
            />
          ))}
        </CardContent>
      </Card>

      {/* Security note */}
      <div className="flex items-start gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
        <ShieldCheck className="h-5 w-5 text-emerald-500 mt-0.5 shrink-0" />
        <div>
          <p className="text-sm font-medium">Your data is secure</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            FinTrack uses Plaid&apos;s bank-level encryption. We never store your
            banking credentials and only have read-only access to your accounts.
          </p>
        </div>
      </div>
    </div>
  );
}
