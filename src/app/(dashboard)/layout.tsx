import Link from "next/link";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import {
  BarChart3,
  Bot,
  CreditCard,
  Home,
  Landmark,
  PieChart,
  Settings,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const sidebarNav = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Accounts", href: "/accounts", icon: Landmark },
  { label: "Transactions", href: "/transactions", icon: CreditCard },
  { label: "Budgets", href: "/budgets", icon: PieChart },
  { label: "Analytics", href: "/dashboard", icon: BarChart3 },
  { label: "AI Coach", href: "/coach", icon: Bot },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* ===== SIDEBAR ===== */}
      <aside className="hidden md:flex md:w-64 flex-col border-r border-border/40 bg-sidebar">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-6 py-5">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-shadow duration-300">
              <Wallet className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
              FinTrack
            </span>
          </Link>
        </div>

        <Separator className="opacity-50" />

        {/* Navigation */}
        <ScrollArea className="flex-1 py-4">
          <nav className="space-y-1 px-3">
            {sidebarNav.map((item) => (
              <Link key={item.label} href={item.href}>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 h-10 px-3 text-muted-foreground hover:text-foreground hover:bg-sidebar-accent"
                >
                  <item.icon className="h-4.5 w-4.5" />
                  {item.label}
                </Button>
              </Link>
            ))}
          </nav>
        </ScrollArea>

        <Separator className="opacity-50" />

        {/* Bottom actions */}
        <div className="p-4 flex items-center justify-between">
          <ThemeToggle />
          <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
            Log out
          </Button>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar (mobile) */}
        <header className="md:hidden flex items-center justify-between border-b border-border/40 px-4 py-3 bg-background/80 backdrop-blur-xl">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600">
              <Wallet className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
              FinTrack
            </span>
          </Link>
          <ThemeToggle />
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl p-6">{children}</div>
        </div>
      </main>
    </div>
  );
}
