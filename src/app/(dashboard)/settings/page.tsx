import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your account settings and subscription.",
};

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your profile, subscription, and preferences.
        </p>
      </div>

      <Card className="border-border/40 bg-card/80">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Settings className="h-4 w-4 text-emerald-500" />
            Account Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64 rounded-lg border border-dashed border-border/60 bg-muted/20 flex items-center justify-center text-sm text-muted-foreground">
            Settings forms — coming in Phase 8
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
