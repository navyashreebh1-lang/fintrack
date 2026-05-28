import { streamText } from "ai";
import { google } from "@ai-sdk/google";
import { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { COACH_SYSTEM_PROMPT } from "@/lib/ai/prompts";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }



    const body = await request.json();
    const messages = body.messages;

    if (!messages || !Array.isArray(messages)) {
      return new Response("Invalid payload: 'messages' array is required.", {
        status: 400,
        headers: { "Content-Type": "text/plain" },
      });
    }

    const coreMessages = messages.map((msg: any) => ({
      role: msg.role,
      content: msg.content || (msg.parts ? msg.parts.map((p: any) => p.text).join("") : ""),
    }));

    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      return new Response(
        "Missing GOOGLE_GENERATIVE_AI_API_KEY environment variable. Please configure it in .env.local",
        { status: 500, headers: { "Content-Type": "text/plain" } }
      );
    }

    // Fetch user's recent spending data for context
    const { data: recentTransactions } = await supabase
      .from("transactions")
      .select(`
        name, 
        amount, 
        date,
        categories (
          name
        )
      `)
      .eq("user_id", user.id)
      .order("date", { ascending: false })
      .limit(50);

    const spendingContext = recentTransactions?.length
      ? `\n\n### User's Recent Transaction Data:\n${recentTransactions
          .map(
            (tx) =>
              `- ₹${Math.abs(tx.amount)} on ${tx.name} (${tx.date}) [Category: ${(tx.categories as any)?.name || "Uncategorized"}]`
          )
          .join("\n")}\n\nUse this data to provide highly personalized, specific insights.`
      : "\n\n### User Data:\nNo transaction data available yet. Ask the user to add some transactions or connect their bank account.";

    const result = streamText({
      model: google("gemini-2.5-flash"),
      system: COACH_SYSTEM_PROMPT + spendingContext,
      messages: coreMessages,
      maxOutputTokens: 1024,
    });
    
    return result.toUIMessageStreamResponse({
      onError: (err) => {
        console.error("AI stream runtime error:", err);
        return err instanceof Error ? err.message : String(err);
      }
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "AI chat failed";
    console.error("AI chat error:", message);
    return new Response(message, {
      status: 500,
      headers: { "Content-Type": "text/plain" },
    });
  }
}
