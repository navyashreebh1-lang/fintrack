"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  CreditCard,
  Home,
  Landmark,
  Menu,
  PieChart,
  Settings,
  Wallet,
  X,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/shared/theme-toggle";

const sidebarNav = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Accounts", href: "/accounts", icon: Landmark },
  { label: "Transactions", href: "/transactions", icon: CreditCard },
  { label: "Budgets", href: "/budgets", icon: PieChart },
  { label: "AI Coach", href: "/coach", icon: Bot },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon" className="h-9 w-9 md:hidden" />
        }
      >
        <Menu className="h-5 w-5" />
        <span className="sr-only">Open menu</span>
      </SheetTrigger>

      <SheetContent
        side="left"
        showCloseButton={false}
        className="w-[280px] bg-black/70 backdrop-blur-xl border-white/5 p-0 flex flex-col"
      >
        {/* Header */}
        <SheetHeader className="px-5 pt-5 pb-3">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2.5"
              onClick={() => setOpen(false)}
            >
              <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-gradient-to-br from-teal-400 to-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.4)]">
                <Wallet className="h-4 w-4 text-teal-950" />
              </div>
              <SheetTitle className="text-lg font-bold tracking-tight bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                FinTrack
              </SheetTitle>
            </Link>
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={() => setOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </SheetHeader>

        <Separator className="opacity-30 mx-5 w-auto" />

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
          {sidebarNav.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                <div
                  className={`flex items-center gap-3 h-12 px-3 text-sm font-medium rounded-xl transition-all duration-200 active:scale-[0.98] ${
                    isActive
                      ? "bg-cyan-500/10 text-cyan-400 shadow-[inset_0_0_0_1px_rgba(6,182,212,0.2)]"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  <item.icon
                    className={`h-5 w-5 ${isActive ? "text-cyan-400" : ""}`}
                  />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-slate-700 text-slate-200 font-semibold text-sm">
                N
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground leading-tight">
                  Naman
                </span>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
