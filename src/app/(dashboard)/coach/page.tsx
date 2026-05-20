import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Coach",
  description: "Get personalized financial advice from your AI coach.",
};

export default function CoachPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">AI Financial Coach</h1>
        <p className="text-muted-foreground mt-1">
          Get personalized financial advice powered by AI.
        </p>
      </div>

      <Card className="border-border/40 bg-card/80">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Bot className="h-4 w-4 text-emerald-500" />
            Financial Coach Chat
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-96 rounded-lg border border-dashed border-border/60 bg-muted/20 flex items-center justify-center text-sm text-muted-foreground">
            AI chat interface — coming in Phase 7 (Premium feature)
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
