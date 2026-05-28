"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { MobileNav } from "@/components/layout/mobile-nav";
import {
  Bot,
  CreditCard,
  Home,
  Landmark,
  PieChart,
  Settings,
  Wallet,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { usePathname } from "next/navigation";

const sidebarNav = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Accounts", href: "/accounts", icon: Landmark },
  { label: "Transactions", href: "/transactions", icon: CreditCard },
  { label: "Budgets", href: "/budgets", icon: PieChart },
  { label: "AI Coach", href: "/coach", icon: Bot },
  { label: "Settings", href: "/settings", icon: Settings },
];

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen min-w-0 bg-transparent">
      {/* ===== SIDEBAR (Desktop / Tablet landscape) ===== */}
      <aside className="hidden md:flex md:w-64 shrink-0 flex-col border-r border-white/40 dark:border-white/5 bg-white/30 dark:bg-black/20 backdrop-blur-2xl shadow-[4px_0_24px_rgba(0,0,0,0.05)] dark:shadow-none">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-6 py-5 mt-2">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 shadow-[0_4px_12px_rgba(6,182,212,0.3)] dark:shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:shadow-[0_6px_16px_rgba(6,182,212,0.4)] dark:group-hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-all duration-300">
              <Wallet className="h-5 w-5 text-teal-950" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
              FinTrack
            </span>
          </Link>
        </div>

        <Separator className="opacity-50 mx-4 w-auto mb-4 border-slate-200 dark:border-white/10" />

        {/* Navigation */}
        <ScrollArea className="flex-1 py-2">
          <nav className="space-y-1.5 px-4">
            {sidebarNav.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.label} href={item.href}>
                  <div
                    className={`flex items-center gap-3 h-11 px-3 text-sm font-medium rounded-xl transition-all duration-300 ${
                      isActive
                        ? "bg-teal-50 dark:bg-cyan-500/10 text-teal-700 dark:text-cyan-400 shadow-[inset_0_0_0_1px_rgba(20,184,166,0.2)] dark:shadow-[inset_0_0_0_1px_rgba(6,182,212,0.2)] drop-shadow-sm dark:drop-shadow-[0_0_8px_rgba(6,182,212,0.2)]"
                        : "text-muted-foreground hover:text-foreground hover:bg-slate-100/60 dark:hover:bg-white/5"
                    }`}
                  >
                    <item.icon className={`h-4.5 w-4.5 ${isActive ? "text-teal-600 dark:text-cyan-400" : ""}`} />
                    {item.label}
                  </div>
                </Link>
              );
            })}
          </nav>
        </ScrollArea>

        {/* Bottom actions: Premium Card & Profile */}
        <div className="p-4 space-y-4">
          {/* Profile & Theme Toggle */}
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center justify-between bg-white/70 dark:bg-white/5 rounded-xl p-2 border border-slate-200/60 dark:border-white/5 hover:bg-white/90 dark:hover:bg-white/10 shadow-sm dark:shadow-none transition-colors cursor-pointer">
              <div className="flex items-center gap-2">
                <div className="flex items-center justify-center h-8 w-8 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm border border-slate-200/60 dark:border-none">
                  N
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground leading-tight">Naman</span>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground mr-1" />
            </div>
            <div className="shrink-0 flex items-center justify-center rounded-xl bg-white/70 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 p-1 shadow-sm dark:shadow-none">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar (mobile & small tablets) — sticky */}
        <header className="md:hidden sticky top-0 z-40 flex items-center justify-between border-b border-slate-200/60 dark:border-white/5 px-4 py-3 bg-white/70 dark:bg-black/60 backdrop-blur-md shadow-sm dark:shadow-none">
          <div className="flex items-center gap-3">
            <MobileNav />
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600">
                <Wallet className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                FinTrack
              </span>
            </Link>
          </div>
          <ThemeToggle />
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8">{children}</div>
        </div>
      </main>
    </div>
  );
}
