import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create a new FinTrack account.",
};

export default function SignupPage() {
  redirect("/login");
}
