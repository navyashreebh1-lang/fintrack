"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { ChevronRight } from "lucide-react";

interface CategoryData {
  name: string;
  value: number;
  color: string;
  icon?: string;
}

interface TopCategoriesCardProps {
  data: CategoryData[];
}

export function TopCategoriesCard({ data }: TopCategoriesCardProps) {
  const top4 = data.sort((a, b) => b.value - a.value).slice(0, 4);
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="transition-all h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-semibold">Top Spending Categories</CardTitle>
        <div className="flex items-center text-xs font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors group">
          View All
          <ChevronRight className="h-4 w-4 ml-0.5 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </CardHeader>
      <CardContent className="mt-4">
        <div className="space-y-5">
          {top4.map((category, index) => {
            const percentage = total > 0 ? (category.value / total) * 100 : 0;
            
            return (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="flex items-center justify-center h-8 w-8 rounded-lg bg-muted/50 backdrop-blur-sm border border-border/40"
                    >
                      <span className="text-sm">{category.icon || "🛒"}</span>
                    </div>
                    <span className="text-sm font-medium text-foreground">{category.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-semibold text-foreground">{formatCurrency(category.value)}</span>
                    <span className="text-xs text-muted-foreground w-8 text-right">{percentage.toFixed(1)}%</span>
                  </div>
                </div>
                
                {/* Thin glowing progress bar */}
                <div className="h-1 w-full bg-muted/50 rounded-full overflow-hidden flex relative ml-11" style={{ width: 'calc(100% - 44px)' }}>
                  <div 
                    className="h-full rounded-full relative z-10 transition-all duration-1000 ease-out"
                    style={{ 
                      width: `${percentage}%`,
                      backgroundColor: category.color,
                      boxShadow: `0 0 10px ${category.color}`
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
