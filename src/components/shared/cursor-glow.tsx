"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useTheme } from "next-themes";

export function CursorGlow() {
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { resolvedTheme } = useTheme();

  // Use framer-motion values for optimal performance (bypasses React renders)
  const cursorX = useMotionValue(-1000);
  const cursorY = useMotionValue(-1000);
  
  // Smooth spring effect to make it feel premium and less jittery
  const springConfig = { damping: 40, stiffness: 300, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    setIsMounted(true);
    
    // Hide completely on touch devices (mobile)
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    window.addEventListener("mousemove", moveCursor, { passive: true });
    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, [cursorX, cursorY, isVisible]);

  // Don't render anything until mounted to avoid hydration mismatch
  if (!isMounted) return null;

  // Determine glow intensity based on theme
  const isDark = resolvedTheme === "dark";
  const glowColor = isDark 
    ? "radial-gradient(circle, rgba(20, 184, 166, 0.08) 0%, rgba(6, 182, 212, 0.04) 30%, transparent 60%)"
    : "radial-gradient(circle, rgba(20, 184, 166, 0.04) 0%, rgba(6, 182, 212, 0.02) 30%, transparent 60%)";

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-50 hidden md:block"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
        opacity: isVisible ? 1 : 0,
        transition: "opacity 0.5s ease-in-out",
      }}
    >
      <div 
        className="w-[800px] h-[800px] rounded-full"
        style={{ background: glowColor }}
      />
    </motion.div>
  );
}
