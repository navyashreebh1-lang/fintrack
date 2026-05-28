"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatCurrency } from "@/lib/utils";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";

interface BudgetRuleData {
  label: string;
  target: number;
  actual: number;
  color: string;
}

interface BudgetRuleCardProps {
  data: BudgetRuleData[];
  totalIncome: number;
}

export function BudgetRuleCard({ data, totalIncome }: BudgetRuleCardProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const totalSpent = data.reduce((acc, curr) => acc + curr.actual, 0);

  // Default colors
  const colors: Record<string, { light: string, dark: string }> = {
    "Needs": { light: "#10b981", dark: "#34d399" }, // Emerald
    "Wants": { light: "#f59e0b", dark: "#fbbf24" }, // Amber
    "Savings": { light: "#3b82f6", dark: "#60a5fa" } // Blue
  };

  const getChartColor = (label: string) => {
    if (!mounted) return colors[label]?.light || "#cbd5e1";
    return theme === "dark" ? colors[label]?.dark : colors[label]?.light;
  };

  const chartData = data.map(d => ({
    name: d.label,
    value: d.actual,
    color: getChartColor(d.label)
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card/90 backdrop-blur-md border border-border/40 p-3 rounded-xl shadow-xl text-sm">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: data.color, boxShadow: `0 0 8px ${data.color}` }} />
            <span className="font-medium text-foreground">{data.name}</span>
          </div>
          <p className="font-bold text-foreground pl-4">{formatCurrency(data.value)}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="transition-all h-full">
      <CardHeader className="flex flex-row items-start justify-between pb-2">
        <div>
          <CardTitle className="text-base font-semibold">50/30/20 Budget Rule</CardTitle>
          <CardDescription className="mt-1">
            Track your spending against the<br className="hidden xl:block" /> recommended budget allocation
          </CardDescription>
        </div>
        <div className="flex items-center text-xs font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors group">
          View Details
          <ChevronRight className="h-4 w-4 ml-0.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </CardHeader>
      
      <CardContent className="mt-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          
          {/* Donut Chart */}
          <div className="relative h-[200px] w-[200px] flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                  cornerRadius={10}
                >
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color} 
                      style={{ filter: `drop-shadow(0px 0px 8px ${entry.color}80)` }}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold text-foreground">
                {formatCurrency(totalSpent)}
              </span>
              <span className="text-[10px] text-muted-foreground">
                of {formatCurrency(totalIncome)}
              </span>
            </div>
          </div>

          {/* Progress Bars */}
          <div className="flex-1 w-full space-y-6">
            {data.map((item) => {
              const targetAmount = (item.target / 100) * totalIncome;
              const percentage = totalIncome > 0 ? (item.actual / totalIncome) * 100 : 0;
              const targetPercentage = item.target;
              const barColor = getChartColor(item.label);

              return (
                <div key={item.label} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: barColor, boxShadow: `0 0 8px ${barColor}` }}
                      />
                      <span className="font-medium text-foreground">
                        {item.label} ({item.target}%)
                      </span>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="font-bold text-sm text-foreground" style={{ color: barColor }}>
                        {formatCurrency(item.actual)}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {percentage.toFixed(0)}%
                      </span>
                    </div>
                  </div>
                  
                  {/* Custom thin glowing progress bar */}
                  <div className="h-1.5 w-full bg-muted/50 rounded-full overflow-hidden flex relative">
                    {/* Actual fill */}
                    <div 
                      className="h-full rounded-full relative z-10 transition-all duration-1000 ease-out"
                      style={{ 
                        width: `${Math.min(percentage, 100)}%`,
                        backgroundColor: barColor,
                        boxShadow: `0 0 10px ${barColor}`
                      }}
                    />
                    {/* Target marker line if needed */}
                  </div>
                </div>
              );
            })}
          </div>
          
        </div>

        <div className="mt-6 pt-4 border-t border-border/20 flex items-center gap-3">
          <div className="h-6 w-6 rounded-md bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
            <span className="text-[10px]">💰</span>
          </div>
          <div className="flex-1 flex justify-between text-xs items-center">
            <span className="text-muted-foreground">Monthly Income</span>
            <span className="font-semibold text-foreground tracking-wide">
              {formatCurrency(totalIncome)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
