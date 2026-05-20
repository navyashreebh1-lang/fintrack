import type { Metadata } from "next";
import Link from "next/link";
import { Wallet } from "lucide-react";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create your FinTrack account and start tracking your finances.",
};

export default function SignupPage() {
  return (
    <div className="space-y-6">
      <Link href="/" className="flex items-center gap-2 mb-8">
        <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/20">
          <Wallet className="h-5 w-5 text-white" />
        </div>
        <span className="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-500 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
          FinTrack
        </span>
      </Link>

      <div>
        <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Enter your email to get started. We&apos;ll send you a verification code.
        </p>
      </div>

      {/* Signup form will be implemented in Phase 4 */}
      <div className="rounded-xl border border-dashed border-border/60 bg-muted/20 p-8 text-center text-sm text-muted-foreground">
        Sign-up form — coming in Phase 4
      </div>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-emerald-600 dark:text-emerald-400 hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
