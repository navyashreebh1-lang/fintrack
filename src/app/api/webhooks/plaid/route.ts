import { NextRequest, NextResponse } from "next/server";
import { getPlaidClient } from "@/lib/plaid/client";
import { createClient as createSupabaseAdmin } from "@supabase/supabase-js";
import { getServerEnv } from "@/lib/env";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { webhook_type, webhook_code, item_id } = body;

    const { supabaseUrl, supabaseServiceRoleKey } = getServerEnv();

    // Use service role for webhook processing (no user context)
    const supabase = createSupabaseAdmin(
      supabaseUrl || "https://dummy.supabase.co",
      supabaseServiceRoleKey || "dummy-key"
    );

    if (webhook_type === "TRANSACTIONS") {
      switch (webhook_code) {
        case "SYNC_UPDATES_AVAILABLE": {
          // Get the plaid item to find the access token and user
          const { data: plaidItem } = await supabase
            .from("plaid_items")
            .select("access_token, user_id, cursor")
            .eq("plaid_item_id", item_id)
            .single();

          if (!plaidItem) {
            console.error("Plaid item not found:", item_id);
            return NextResponse.json({ error: "Item not found" }, { status: 404 });
          }

          const plaidClient = getPlaidClient();
          let cursor = plaidItem.cursor || undefined;
          let hasMore = true;

          while (hasMore) {
            const response = await plaidClient.transactionsSync({
              access_token: plaidItem.access_token,
              cursor,
            });

            const { added, modified, removed, has_more, next_cursor } =
              response.data;

            // Upsert added transactions
            if (added.length > 0) {
              const transactionsToInsert = added.map((tx) => ({
                user_id: plaidItem.user_id,
                plaid_transaction_id: tx.transaction_id,
                name: tx.name,
                merchant_name: tx.merchant_name,
                amount: tx.amount,
                currency_code: tx.iso_currency_code ?? "USD",
                date: tx.date,
                pending: tx.pending,
                payment_channel: tx.payment_channel,
                plaid_categories: tx.category,
              }));

              await supabase.from("transactions").upsert(transactionsToInsert, {
                onConflict: "plaid_transaction_id",
              });
            }

            // Update modified transactions
            for (const tx of modified) {
              await supabase
                .from("transactions")
                .update({
                  name: tx.name,
                  merchant_name: tx.merchant_name,
                  amount: tx.amount,
                  date: tx.date,
                  pending: tx.pending,
                })
                .eq("plaid_transaction_id", tx.transaction_id);
            }

            // Delete removed transactions
            for (const tx of removed) {
              if (tx.transaction_id) {
                await supabase
                  .from("transactions")
                  .delete()
                  .eq("plaid_transaction_id", tx.transaction_id);
              }
            }

            cursor = next_cursor;
            hasMore = has_more;
          }

          // Update cursor
          await supabase
            .from("plaid_items")
            .update({ cursor })
            .eq("plaid_item_id", item_id);

          break;
        }

        case "DEFAULT_UPDATE":
        case "INITIAL_UPDATE":
        case "HISTORICAL_UPDATE":
          // These are handled by the sync endpoint above
          break;

        default:
          console.log("Unhandled transaction webhook:", webhook_code);
      }
    }

    if (webhook_type === "ITEM") {
      switch (webhook_code) {
        case "ERROR": {
          await supabase
            .from("plaid_items")
            .update({ status: "error" })
            .eq("plaid_item_id", item_id);
          break;
        }
        case "PENDING_EXPIRATION": {
          // Mark item for re-authentication
          await supabase
            .from("plaid_items")
            .update({ status: "disconnected" })
            .eq("plaid_item_id", item_id);
          break;
        }
        default:
          console.log("Unhandled item webhook:", webhook_code);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Webhook processing failed";
    console.error("Plaid webhook error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
