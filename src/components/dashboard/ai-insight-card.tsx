"use client";

import { Sparkles, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function AiInsightCard() {
  return (
    <Card className="transition-all h-full relative overflow-hidden group">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-10 group-hover:bg-emerald-500/20 transition-all duration-700" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -z-10" />

      <CardContent className="p-6 h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-purple-400 drop-shadow-[0_0_8px_rgba(192,132,252,0.8)]" />
            <h3 className="font-semibold text-foreground">AI Insight</h3>
          </div>

          <p className="text-sm text-foreground/90 leading-relaxed">
            Great job! 🎉 You&apos;ve kept your expenses <span className="font-bold text-emerald-500">12%</span> lower than last month.
          </p>
          <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
            Try increasing your savings by <span className="font-semibold text-emerald-500">₹5,000</span> this month to reach your goal faster.
          </p>
        </div>

        {/* Abstract Chart Illustration */}
        <div className="mt-8 relative h-32 w-full rounded-xl bg-gradient-to-br from-teal-100/40 to-indigo-100/40 dark:from-indigo-900/40 dark:to-slate-900/40 border border-white/60 dark:border-white/10 flex items-center justify-center overflow-hidden shadow-inner backdrop-blur-sm">
          {/* Decorative glowing lines */}
          <div className="absolute inset-0 opacity-20 dark:opacity-20 bg-[linear-gradient(to_right,#80808022_1px,transparent_1px),linear-gradient(to_bottom,#80808022_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]" />
          
          <TrendingUp className="h-12 w-12 text-emerald-500 dark:text-emerald-400 drop-shadow-[0_0_12px_rgba(16,185,129,0.4)] dark:drop-shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
          
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-indigo-300/40 dark:bg-indigo-500/30 rounded-full blur-xl" />
          <div className="absolute top-2 left-2 w-2 h-2 bg-purple-500 dark:bg-purple-400 rounded-full blur-[1px] shadow-[0_0_8px_rgba(168,85,247,0.6)] dark:shadow-[0_0_8px_#c084fc]" />
          <div className="absolute bottom-6 right-8 w-1.5 h-1.5 bg-emerald-500 dark:bg-emerald-400 rounded-full blur-[1px] shadow-[0_0_8px_rgba(16,185,129,0.6)] dark:shadow-[0_0_8px_#34d399]" />
        </div>
      </CardContent>
    </Card>
  );
}
