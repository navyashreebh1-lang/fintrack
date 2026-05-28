"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, YAxis } from "recharts";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: React.ReactNode;
  data: number[];
  colorTheme?: "emerald" | "blue" | "rose" | "purple";
}

export function StatCard({
  label,
  value,
  change,
  positive,
  icon,
  data,
  colorTheme = "emerald",
}: StatCardProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Map theme to hex colors for Recharts
  const themeColors = {
    emerald: {
      light: "#10b981", // Tailwind emerald-500
      dark: "#34d399", // Tailwind emerald-400
      glow: "rgba(16, 185, 129, 0.2)",
    },
    blue: {
      light: "#3b82f6", // Tailwind blue-500
      dark: "#60a5fa", // Tailwind blue-400
      glow: "rgba(59, 130, 246, 0.2)",
    },
    rose: {
      light: "#f43f5e", // Tailwind rose-500
      dark: "#fb7185", // Tailwind rose-400
      glow: "rgba(244, 63, 94, 0.2)",
    },
    purple: {
      light: "#a855f7", // Tailwind purple-500
      dark: "#c084fc", // Tailwind purple-400
      glow: "rgba(168, 85, 247, 0.2)",
    },
  };

  const currentThemeColors = themeColors[colorTheme];
  const chartColor =
    mounted && theme === "dark" ? currentThemeColors.dark : currentThemeColors.light;
  
  const chartData = data.map((val, i) => ({ value: val, index: i }));

  // Generate a unique ID for the gradient based on the label
  const gradientId = `gradient-${label.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="relative overflow-hidden flex flex-col p-3 md:p-5 rounded-[24px] backdrop-blur-xl md:backdrop-blur-2xl transition-all duration-300 bg-white/30 border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.1),inset_0_1px_0_0_rgba(255,255,255,1)] hover:bg-white/40 hover:shadow-[0_12px_40px_rgba(20,184,166,0.2)] hover:border-teal-200 dark:bg-card/40 dark:border-border/40 dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] dark:hover:bg-card/60"
    >
      {/* Background Glow */}
      <div 
        className="absolute -right-6 -top-6 w-24 h-24 rounded-full blur-3xl opacity-50"
        style={{ backgroundColor: currentThemeColors.glow }}
      />

      <div className="flex items-center justify-between mb-2 md:mb-4 z-10">
        <div className="flex items-center gap-2 md:gap-3">
          <div 
            className="flex items-center justify-center h-8 w-8 md:h-10 md:w-10 rounded-full border shadow-sm backdrop-blur-md"
            style={{ 
              backgroundColor: `${currentThemeColors.glow}`,
              borderColor: `${chartColor}30`,
              color: chartColor
            }}
          >
            {icon}
          </div>
          <span className="text-xs md:text-sm font-medium text-muted-foreground truncate">{label}</span>
        </div>
      </div>

      <div className="z-10">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-foreground truncate">
          {value}
        </h3>
        
        <div className="flex items-center gap-2 mt-2">
          <div 
            className="flex items-center text-xs font-semibold px-1.5 py-0.5 rounded-md"
            style={{ 
              backgroundColor: positive ? "rgba(16, 185, 129, 0.1)" : "rgba(244, 63, 94, 0.1)",
              color: positive ? "#10b981" : "#f43f5e"
            }}
          >
            {positive ? <ArrowUpRight className="h-3 w-3 mr-0.5" /> : <ArrowDownRight className="h-3 w-3 mr-0.5" />}
            {change}
          </div>
          <span className="text-xs text-muted-foreground">vs last month</span>
        </div>
      </div>

      {/* Sparkline Chart */}
      <div className="h-[40px] md:h-[60px] w-full mt-2 md:mt-4 -mx-2 -mb-2 z-10">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={chartColor} stopOpacity={0.8} />
                <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <YAxis domain={['dataMin', 'dataMax']} hide />
            <Line
              type="monotone"
              dataKey="value"
              stroke={chartColor}
              strokeWidth={3}
              dot={false}
              activeDot={false}
              isAnimationActive={true}
              animationDuration={1500}
              style={{
                filter: `drop-shadow(0px 4px 6px ${currentThemeColors.glow})`,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
