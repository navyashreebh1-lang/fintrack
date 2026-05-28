"use client";

import { motion } from "framer-motion";
import { Landmark, ArrowUpRight, ArrowDownRight, CreditCard, Building2, PiggyBank, Wallet } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { INDIAN_BANKS } from "@/lib/constants/indian-banks";

interface AccountCardProps {
  name: string;
  type: string;
  balance: number;
  mask: string | null;
  institution: string | null;
  lastSynced?: string | null;
  bankId?: string;
}

// Map account types to appropriate icons
const getTypeIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case "savings":
      return <PiggyBank className="h-5 w-5" />;
    case "credit":
      return <CreditCard className="h-5 w-5" />;
    case "checking":
      return <Wallet className="h-5 w-5" />;
    case "investment":
      return <ArrowUpRight className="h-5 w-5" />;
    default:
      return <Building2 className="h-5 w-5" />;
  }
};

export function AccountCard({
  name,
  type,
  balance,
  mask,
  institution,
  lastSynced,
  bankId,
}: AccountCardProps) {
  // Find bank metadata or use fallback
  const bankMeta = INDIAN_BANKS.find((b) => b.id === bankId) || INDIAN_BANKS.find((b) => b.id === "other");
  
  const typeColor =
    type === "credit"
      ? "text-rose-500 dark:text-rose-400"
      : type === "investment"
        ? "text-indigo-500 dark:text-indigo-400"
        : "text-emerald-600 dark:text-emerald-400";

  const bankBrandColor = bankMeta?.color || "#10b981";
  const bankBgColor = bankMeta?.bgColor || "rgba(16, 185, 129, 0.1)";

  return (
    <motion.div 
      whileHover={{ y: -2, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group relative flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
    >
      {/* Subtle brand color edge highlight */}
      <div 
        className="absolute left-0 top-0 bottom-0 w-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ backgroundColor: bankBrandColor }}
      />
      
      <div className="flex items-start sm:items-center gap-4">
        {/* Bank Logo / Icon area */}
        <motion.div 
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center h-12 w-12 rounded-xl shrink-0 border"
          style={{ 
            backgroundColor: bankBgColor,
            borderColor: `${bankBrandColor}30`,
            color: bankBrandColor
          }}
        >
          {bankMeta?.logoEmoji && bankMeta.logoEmoji !== "🏦" ? (
            <span className="text-xl">{bankMeta.logoEmoji}</span>
          ) : (
            getTypeIcon(type)
          )}
        </motion.div>
        
        <div className="flex flex-col">
          <p className="font-semibold text-base tracking-tight text-foreground/90 group-hover:text-foreground transition-colors">
            {name}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground/80 mt-1">
            {institution && <span className="font-medium text-muted-foreground">{institution}</span>}
            {mask && (
              <>
                <span className="opacity-40">•</span>
                <span className="tracking-widest opacity-80">•••• {mask}</span>
              </>
            )}
            <span className="opacity-40">•</span>
            <span className="capitalize px-1.5 py-0.5 rounded-md bg-muted/50 font-medium">
              {type}
            </span>
          </div>
        </div>
      </div>
      
      <div className="text-left sm:text-right mt-4 sm:mt-0 ml-16 sm:ml-0 flex flex-col sm:items-end">
        {/* Balance Counter (using standard format for now, can be animated more with framer-motion variants if needed) */}
        <motion.p 
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className={`text-lg sm:text-xl font-bold tracking-tight ${typeColor}`}
        >
          {formatCurrency(balance)}
        </motion.p>
        
        <div className="flex items-center gap-1.5 mt-1 sm:mt-1.5 text-xs text-muted-foreground/60">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Active</span>
          {lastSynced && (
            <>
              <span className="opacity-40">•</span>
              <span>Synced {new Date(lastSynced).toLocaleDateString()}</span>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
