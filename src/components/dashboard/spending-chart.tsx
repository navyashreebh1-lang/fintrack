"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface MonthlyData {
  month: string;
  needs: number;
  wants: number;
  savings: number;
}

interface SpendingChartProps {
  data: MonthlyData[];
}

export function SpendingChart({ data }: SpendingChartProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const colors = {
    needs: mounted && theme === "dark" ? "#34d399" : "#10b981",
    wants: mounted && theme === "dark" ? "#fbbf24" : "#f59e0b",
    savings: mounted && theme === "dark" ? "#60a5fa" : "#3b82f6",
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const total = payload.reduce((sum: number, entry: any) => sum + entry.value, 0);
      
      return (
        <div className="bg-card/90 backdrop-blur-md border border-border/40 p-4 rounded-xl shadow-xl dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
          <p className="font-semibold text-sm mb-3 text-foreground">{label} 2025</p>
          <div className="space-y-2">
            {payload.map((entry: any, index: number) => (
              <div key={index} className="flex justify-between items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-full" 
                    style={{ backgroundColor: entry.color, boxShadow: `0 0 8px ${entry.color}` }}
                  />
                  <span className="text-muted-foreground capitalize">{entry.name}</span>
                </div>
                <span className="font-medium text-foreground">{formatCurrency(entry.value)}</span>
              </div>
            ))}
            <div className="pt-2 mt-2 border-t border-border/40 flex justify-between items-center gap-6 text-sm">
              <span className="font-semibold text-foreground">Total</span>
              <span className="font-bold text-foreground">{formatCurrency(total)}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="transition-all h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            Spending Trend
          </CardTitle>
          <CardDescription>
            Breakdown by Needs, Wants & Savings over the past 6 months
          </CardDescription>
        </div>
        <div className="h-8 rounded-md bg-muted/50 flex items-center px-3 border border-border/40 text-xs font-medium cursor-pointer hover:bg-muted transition-colors">
          Monthly <span className="ml-2 text-[10px]">▼</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[250px] md:h-[300px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 5, left: -25, bottom: 0 }}
              barSize={24}
            >
              <defs>
                {/* Needs Gradient */}
                <linearGradient id="colorNeeds" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={colors.needs} stopOpacity={1} />
                  <stop offset="100%" stopColor={colors.needs} stopOpacity={0.6} />
                </linearGradient>
                {/* Wants Gradient */}
                <linearGradient id="colorWants" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={colors.wants} stopOpacity={1} />
                  <stop offset="100%" stopColor={colors.wants} stopOpacity={0.6} />
                </linearGradient>
                {/* Savings Gradient */}
                <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={colors.savings} stopOpacity={1} />
                  <stop offset="100%" stopColor={colors.savings} stopOpacity={0.6} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="hsl(var(--border))"
                opacity={0.2}
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip cursor={{ fill: 'transparent' }} content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ paddingTop: "20px" }}
                iconType="circle"
                formatter={(value) => <span className="text-xs text-muted-foreground ml-1">{value}</span>}
              />
              <Bar
                dataKey="savings"
                name="Savings"
                fill="url(#colorSavings)"
                radius={[8, 8, 0, 0]}
                stackId="a"
              />
              <Bar
                dataKey="wants"
                name="Wants"
                fill="url(#colorWants)"
                radius={[0, 0, 0, 0]}
                stackId="a"
              />
              <Bar
                dataKey="needs"
                name="Needs"
                fill="url(#colorNeeds)"
                radius={[0, 0, 8, 8]}
                stackId="a"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
