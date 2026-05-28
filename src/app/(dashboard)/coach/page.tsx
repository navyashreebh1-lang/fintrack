import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot } from "lucide-react";
import { ChatInterface } from "@/components/coach/chat-interface";

export const metadata: Metadata = {
  title: "AI Coach",
  description: "Get personalized financial advice powered by AI.",
};

export default function CoachPage() {

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">AI Financial Coach</h1>
        <p className="text-muted-foreground mt-1">
          Get personalized advice based on the 50/30/20 budgeting rule.
        </p>
      </div>

      <Card className="border-border/40 bg-card/80 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Bot className="h-4 w-4 text-emerald-500" />
            Chat with your Coach
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChatInterface />
        </CardContent>
      </Card>
    </div>
  );
}
