import { NextResponse } from "next/server";

export async function POST() {
  // Stripe webhook handler — will be implemented in Phase 8
  return NextResponse.json({ received: true });
}
