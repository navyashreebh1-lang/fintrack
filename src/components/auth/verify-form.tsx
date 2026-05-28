"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { verifyOtpSchema, VerifyOtpInput } from "@/lib/validators/schemas";

export function VerifyForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(600); // 10 minutes
  const supabase = createClient();

  const form = useForm<VerifyOtpInput>({
    resolver: zodResolver(verifyOtpSchema),
    defaultValues: {
      email: "",
      token: "",
    },
  });

  useEffect(() => {
    // Retrieve email from localStorage
    const savedEmail = localStorage.getItem("auth_email");
    if (savedEmail) {
      form.setValue("email", savedEmail);
    } else {
      router.push("/login");
    }
  }, [form, router]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  async function onSubmit(data: VerifyOtpInput) {
    setIsLoading(true);
    try {
      const { error } = await supabase.auth.verifyOtp({
        email: data.email,
        token: data.token,
        type: "email", // Use "email" for OTP
      });

      if (error) {
        throw error;
      }

      toast.success("Successfully verified!");
      localStorage.removeItem("auth_email");
      router.push("/dashboard");
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || "Invalid verification code");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="token">6-Digit Code</Label>
        <Input
          id="token"
          placeholder="123456"
          maxLength={6}
          {...form.register("token")}
        />
        {form.formState.errors.token && (
          <p className="text-sm text-destructive">
            {form.formState.errors.token.message}
          </p>
        )}
      </div>

      <div className="text-sm text-center text-muted-foreground mb-4">
        Time remaining: <span className="font-medium text-foreground">{formatTime(countdown)}</span>
      </div>

      <Button
        type="submit"
        className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500"
        disabled={isLoading || countdown === 0}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Verify Code
      </Button>

      {countdown === 0 && (
        <p className="text-sm text-destructive text-center">
          Code expired. Please request a new one.
        </p>
      )}
    </form>
  );
}
