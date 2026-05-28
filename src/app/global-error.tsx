"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Global Error boundary caught:", error);
  }, [error]);

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex items-center justify-center bg-slate-950 p-4">
        <div className="max-w-md w-full space-y-6 text-center bg-slate-900 p-8 rounded-xl border border-slate-800 shadow-2xl">
          <div className="flex justify-center">
            <div className="p-4 bg-red-500/10 rounded-full border border-red-500/20">
              <AlertCircle className="h-10 w-10 text-red-400" />
            </div>
          </div>
          
          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight text-slate-100">
              Something went wrong
            </h1>
            <p className="text-slate-400 text-sm">
              We encountered an unexpected error. Our team has been notified.
            </p>
          </div>

          <Button
            onClick={() => reset()}
            className="w-full font-medium"
            variant="default"
          >
            Try again
          </Button>
        </div>
      </body>
    </html>
  );
}
