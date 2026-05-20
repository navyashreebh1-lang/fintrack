import Link from "next/link";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import {
  ArrowRight,
  BarChart3,
  Bot,
  CreditCard,
  Landmark,
  Lock,
  PieChart,
  Shield,
  Sparkles,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* ===== NAVIGATION ===== */}
      <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-shadow duration-300">
              <Wallet className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
              FinTrack
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </a>
            <a href="#security" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Security
            </a>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                Log in
              </Button>
            </Link>
            <Link href="/signup">
              <Button
                size="sm"
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300"
              >
                Get Started
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden">
        {/* Gradient background orbs */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="absolute top-20 right-1/4 w-80 h-80 bg-teal-500/10 dark:bg-teal-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-gradient-to-t from-emerald-500/5 to-transparent rounded-full blur-2xl" />
        </div>

        <div className="mx-auto max-w-7xl px-6 pt-24 pb-20 lg:pt-32 lg:pb-28">
          <div className="mx-auto max-w-3xl text-center">
            <Badge
              variant="outline"
              className="mb-6 px-4 py-1.5 text-sm font-medium border-emerald-500/30 text-emerald-700 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-3 duration-700"
            >
              <Sparkles className="mr-1.5 h-3.5 w-3.5" />
              AI-Powered Financial Intelligence
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both delay-150">
              Master your money with{" "}
              <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400 dark:from-emerald-400 dark:via-teal-400 dark:to-emerald-300 bg-clip-text text-transparent">
                intelligent tracking
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700 fill-mode-both delay-300">
              Connect your bank accounts, track every transaction, and receive
              personalized AI coaching based on the{" "}
              <span className="font-semibold text-foreground">50/30/20 rule</span>.
              Take control of your financial future.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 fill-mode-both delay-500">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="h-12 px-8 text-base bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all duration-300 hover:-translate-y-0.5"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#features">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 px-8 text-base border-border/60 hover:bg-accent/50"
                >
                  See How It Works
                </Button>
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground animate-in fade-in slide-in-from-bottom-7 duration-700 fill-mode-both delay-700">
              <div className="flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-emerald-500" />
                Bank-grade encryption
              </div>
              <div className="hidden sm:flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-emerald-500" />
                SOC 2 compliant
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-emerald-500" />
                Real-time sync
              </div>
            </div>
          </div>

          {/* Dashboard Preview Card */}
          <div className="mt-16 mx-auto max-w-5xl animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both delay-1000">
            <div className="relative rounded-2xl border border-border/50 bg-card/80 backdrop-blur-xl shadow-2xl shadow-black/5 dark:shadow-black/30 overflow-hidden">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-muted/30">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-400/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400/80" />
                  <div className="h-3 w-3 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="h-6 rounded-md bg-muted/50 max-w-xs mx-auto flex items-center justify-center text-xs text-muted-foreground">
                    app.fintrack.io/dashboard
                  </div>
                </div>
              </div>

              {/* Mock Dashboard Content */}
              <div className="p-6 grid grid-cols-12 gap-4">
                {/* Stat Cards Row */}
                <div className="col-span-3 rounded-xl bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 dark:from-emerald-500/15 dark:to-emerald-600/10 border border-emerald-500/10 p-4">
                  <div className="text-xs text-muted-foreground mb-1">Total Balance</div>
                  <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">$24,580</div>
                  <div className="text-xs text-emerald-600/70 dark:text-emerald-400/70 mt-1 flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" /> +12.5%
                  </div>
                </div>
                <div className="col-span-3 rounded-xl bg-muted/30 border border-border/40 p-4">
                  <div className="text-xs text-muted-foreground mb-1">Monthly Income</div>
                  <div className="text-xl font-bold">$6,200</div>
                  <div className="text-xs text-muted-foreground mt-1">+$200 vs last</div>
                </div>
                <div className="col-span-3 rounded-xl bg-muted/30 border border-border/40 p-4">
                  <div className="text-xs text-muted-foreground mb-1">Expenses</div>
                  <div className="text-xl font-bold">$3,847</div>
                  <div className="text-xs text-red-500 mt-1">62% of income</div>
                </div>
                <div className="col-span-3 rounded-xl bg-muted/30 border border-border/40 p-4">
                  <div className="text-xs text-muted-foreground mb-1">Savings Rate</div>
                  <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400">38%</div>
                  <div className="text-xs text-emerald-600/70 dark:text-emerald-400/70 mt-1">Above target</div>
                </div>

                {/* Chart Placeholder */}
                <div className="col-span-8 rounded-xl bg-muted/20 border border-border/40 p-4 h-48">
                  <div className="text-sm font-medium mb-3">Monthly Spending Trend</div>
                  <div className="flex items-end gap-2 h-32">
                    {[65, 45, 75, 55, 80, 60, 70, 50, 85, 40, 65, 55].map(
                      (h, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1">
                          <div
                            className="w-full rounded-t-sm bg-gradient-to-t from-emerald-500 to-teal-400 opacity-70 hover:opacity-100 transition-opacity"
                            style={{ height: `${h}%` }}
                          />
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* 50/30/20 Sidebar */}
                <div className="col-span-4 rounded-xl bg-muted/20 border border-border/40 p-4 h-48">
                  <div className="text-sm font-medium mb-3">Budget Rule</div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Needs (50%)</span>
                        <span className="text-emerald-500">48%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted">
                        <div className="h-full rounded-full bg-emerald-500" style={{ width: "96%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Wants (30%)</span>
                        <span className="text-amber-500">34%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted">
                        <div className="h-full rounded-full bg-amber-500" style={{ width: "113%" }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Savings (20%)</span>
                        <span className="text-sky-500">18%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted">
                        <div className="h-full rounded-full bg-sky-500" style={{ width: "90%" }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <Badge
              variant="outline"
              className="mb-4 px-3 py-1 text-sm border-emerald-500/30 text-emerald-700 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30"
            >
              Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Everything you need to{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
                manage money wisely
              </span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              From automatic bank sync to AI-powered financial coaching,
              FinTrack gives you the complete toolkit for financial freedom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="group relative overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300 hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PRICING SECTION ===== */}
      <section id="pricing" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <Badge
              variant="outline"
              className="mb-4 px-3 py-1 text-sm border-emerald-500/30 text-emerald-700 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30"
            >
              Pricing
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
              Start free, upgrade when you&apos;re ready for AI-powered insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Tier */}
            <Card className="border-border/50 bg-card/60 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold">Free</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">$0</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Perfect for getting started with expense tracking.
                </p>
                <ul className="mt-8 space-y-3">
                  {freeTierFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <div className="h-5 w-5 rounded-full bg-emerald-500/10 flex items-center justify-center">
                        <Zap className="h-3 w-3 text-emerald-500" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/signup" className="block mt-8">
                  <Button variant="outline" className="w-full">
                    Get Started Free
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Premium Tier */}
            <Card className="relative border-emerald-500/30 bg-card/80 backdrop-blur-sm shadow-xl shadow-emerald-500/5">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-0 shadow-lg px-4">
                  Most Popular
                </Badge>
              </div>
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold">Premium</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">$9</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  Unlock AI coaching and unlimited bank connections.
                </p>
                <ul className="mt-8 space-y-3">
                  {premiumTierFeatures.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <div className="h-5 w-5 rounded-full bg-emerald-500/10 flex items-center justify-center">
                        <Sparkles className="h-3 w-3 text-emerald-500" />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/signup?plan=premium" className="block mt-8">
                  <Button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/25">
                    Start Premium Trial
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ===== SECURITY SECTION ===== */}
      <section id="security" className="py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/10 mx-auto mb-6">
              <Shield className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Your data is{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
                always secure
              </span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Bank-grade AES-256 encryption, Row Level Security on every data
              table, and read-only bank access through Plaid. We never store
              your banking credentials.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {securityFeatures.map((sf) => (
              <div key={sf.title} className="text-center p-6">
                <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-emerald-500/10 mx-auto mb-3">
                  {sf.icon}
                </div>
                <h3 className="font-semibold mb-1">{sf.title}</h3>
                <p className="text-sm text-muted-foreground">{sf.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-border/40 py-12">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center h-7 w-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600">
              <Wallet className="h-4 w-4 text-white" />
            </div>
            <span className="font-semibold bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
              FinTrack
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} FinTrack. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

// ---- Data ----

const features = [
  {
    title: "Bank Account Sync",
    description:
      "Securely connect checking, savings, credit, and investment accounts via Plaid for automatic transaction imports.",
    icon: <Landmark className="h-6 w-6" />,
  },
  {
    title: "Smart Budgeting",
    description:
      "Set custom budgets with the 50/30/20 rule — Needs, Wants, and Savings — and track progress in real-time.",
    icon: <PieChart className="h-6 w-6" />,
  },
  {
    title: "AI Financial Coach",
    description:
      "Get personalized advice from an AI coach that analyzes your spending patterns and suggests improvements.",
    icon: <Bot className="h-6 w-6" />,
  },
  {
    title: "Interactive Dashboard",
    description:
      "Visualize monthly trends, category breakdowns, net worth progression, and savings rates with rich charts.",
    icon: <BarChart3 className="h-6 w-6" />,
  },
  {
    title: "Subscription Billing",
    description:
      "Upgrade to Premium through secure Stripe checkout for AI coaching and unlimited bank connections.",
    icon: <CreditCard className="h-6 w-6" />,
  },
  {
    title: "Real-time Analytics",
    description:
      "Watch your financial health evolve with live-updating metrics, savings rate trends, and spending alerts.",
    icon: <TrendingUp className="h-6 w-6" />,
  },
];

const freeTierFeatures = [
  "Dashboard with basic analytics",
  "Manual transaction entry",
  "1 bank account connection",
  "3 budget categories",
  "Light & dark themes",
];

const premiumTierFeatures = [
  "Everything in Free",
  "AI Financial Coach (Claude-powered)",
  "Unlimited bank connections",
  "Unlimited budget categories",
  "CSV/PDF data export",
  "Priority support",
];

const securityFeatures = [
  {
    title: "AES-256 Encryption",
    description: "All data encrypted at rest and in transit.",
    icon: <Lock className="h-6 w-6 text-emerald-500" />,
  },
  {
    title: "Row Level Security",
    description: "Every database query is tenant-isolated.",
    icon: <Shield className="h-6 w-6 text-emerald-500" />,
  },
  {
    title: "Read-Only Access",
    description: "Plaid connections are read-only. We can never move money.",
    icon: <Landmark className="h-6 w-6 text-emerald-500" />,
  },
];
