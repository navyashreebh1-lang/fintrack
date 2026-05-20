import { NextResponse } from "next/server";

export async function POST() {
  // Plaid webhook handler — will be implemented in Phase 5
  return NextResponse.json({ received: true });
}
