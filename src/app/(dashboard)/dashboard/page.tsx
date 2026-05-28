import type { Metadata } from "next";
import { DashboardClient } from "./dashboard-client";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your financial overview at a glance.",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  // Fetch accounts
  const { data: accounts } = await supabase
    .from("accounts")
    .select("*")
    .eq("user_id", user.id);

  // Fetch transactions
  const { data: transactions } = await supabase
    .from("transactions")
    .select(`
      *,
      categories (
        name,
        icon,
        color,
        budget_type
      )
    `)
    .eq("user_id", user.id)
    .order("date", { ascending: false });

  return <DashboardClient accounts={accounts || []} transactions={transactions || []} />;
}
