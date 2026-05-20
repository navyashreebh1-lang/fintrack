import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  PiggyBank,
  TrendingUp,
  Wallet,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your financial overview at a glance.",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Your financial overview at a glance.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-border/40 bg-card/80 backdrop-blur-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                {stat.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-1 mt-1">
                <Badge
                  variant="outline"
                  className={`text-xs font-normal ${
                    stat.positive
                      ? "text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                      : "text-red-500 border-red-500/20"
                  }`}
                >
                  {stat.positive ? (
                    <ArrowUpRight className="h-3 w-3 mr-0.5" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 mr-0.5" />
                  )}
                  {stat.change}
                </Badge>
                <span className="text-xs text-muted-foreground">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart placeholders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-border/40 bg-card/80">
          <CardHeader>
            <CardTitle className="text-base">Monthly Spending Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 rounded-lg border border-dashed border-border/60 bg-muted/20 flex items-center justify-center text-sm text-muted-foreground">
              Recharts visualization — coming in Phase 6
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/40 bg-card/80">
          <CardHeader>
            <CardTitle className="text-base">50/30/20 Budget Rule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 rounded-lg border border-dashed border-border/60 bg-muted/20 flex items-center justify-center text-sm text-muted-foreground">
              Budget breakdown — coming in Phase 6
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent transactions placeholder */}
      <Card className="border-border/40 bg-card/80">
        <CardHeader>
          <CardTitle className="text-base">Recent Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-48 rounded-lg border border-dashed border-border/60 bg-muted/20 flex items-center justify-center text-sm text-muted-foreground">
            Transaction list — coming in Phase 6
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Mock stats for visual scaffolding
const stats = [
  {
    label: "Total Balance",
    value: "$24,580.00",
    change: "+12.5%",
    positive: true,
    icon: <Wallet className="h-4 w-4 text-emerald-500" />,
  },
  {
    label: "Monthly Income",
    value: "$6,200.00",
    change: "+$200",
    positive: true,
    icon: <DollarSign className="h-4 w-4 text-emerald-500" />,
  },
  {
    label: "Monthly Expenses",
    value: "$3,847.00",
    change: "+8.2%",
    positive: false,
    icon: <TrendingUp className="h-4 w-4 text-emerald-500" />,
  },
  {
    label: "Savings Rate",
    value: "38%",
    change: "+3%",
    positive: true,
    icon: <PiggyBank className="h-4 w-4 text-emerald-500" />,
  },
];
