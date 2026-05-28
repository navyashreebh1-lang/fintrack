import { NextRequest, NextResponse } from "next/server";
import { getPlaidClient } from "@/lib/plaid/client";
import { createClient } from "@/lib/supabase/server";
import { exchangePlaidTokenSchema } from "@/lib/validators/schemas";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = exchangePlaidTokenSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { publicToken, institutionId, institutionName } = parsed.data;
    const plaidClient = getPlaidClient();

    // Exchange public token for access token
    const exchangeResponse = await plaidClient.itemPublicTokenExchange({
      public_token: publicToken,
    });

    const { access_token, item_id } = exchangeResponse.data;

    // Store the Plaid item in the database
    const { error: insertItemError } = await supabase
      .from("plaid_items")
      .insert({
        user_id: user.id,
        plaid_item_id: item_id,
        access_token,
        institution_id: institutionId,
        institution_name: institutionName,
        status: "active",
      });

    if (insertItemError) {
      console.error("Error saving plaid item:", insertItemError);
      return NextResponse.json(
        { error: "Failed to save bank connection" },
        { status: 500 }
      );
    }

    // Fetch accounts from Plaid
    const accountsResponse = await plaidClient.accountsGet({
      access_token,
    });

    // Store accounts in database
    const accountsToInsert = accountsResponse.data.accounts.map((account) => ({
      user_id: user.id,
      plaid_account_id: account.account_id,
      plaid_item_id: item_id,
      name: account.name,
      official_name: account.official_name,
      type: mapPlaidAccountType(account.type),
      subtype: account.subtype,
      current_balance: account.balances.current ?? 0,
      available_balance: account.balances.available,
      currency_code: account.balances.iso_currency_code ?? "USD",
      mask: account.mask,
    }));

    const { error: insertAccountsError } = await supabase
      .from("accounts")
      .insert(accountsToInsert);

    if (insertAccountsError) {
      console.error("Error saving accounts:", insertAccountsError);
    }

    // Trigger initial transaction sync
    await syncTransactions(plaidClient, access_token, item_id, user.id, supabase);

    return NextResponse.json({
      success: true,
      accounts: accountsResponse.data.accounts.length,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Failed to exchange token";
    console.error("Plaid exchange error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

function mapPlaidAccountType(
  type: string
): "checking" | "savings" | "credit" | "investment" | "other" {
  switch (type) {
    case "depository":
      return "checking";
    case "credit":
      return "credit";
    case "investment":
      return "investment";
    case "loan":
      return "other";
    default:
      return "other";
  }
}

async function syncTransactions(
  plaidClient: ReturnType<typeof getPlaidClient>,
  accessToken: string,
  itemId: string,
  userId: string,
  supabase: Awaited<ReturnType<typeof createClient>>
) {
  try {
    // Get cursor for this item
    const { data: plaidItem } = await supabase
      .from("plaid_items")
      .select("cursor")
      .eq("plaid_item_id", itemId)
      .single();

    let cursor = plaidItem?.cursor || undefined;
    let hasMore = true;

    while (hasMore) {
      const response = await plaidClient.transactionsSync({
        access_token: accessToken,
        cursor,
      });

      const { added, modified, removed, has_more, next_cursor } =
        response.data;

      // Process added transactions
      if (added.length > 0) {
        const transactionsToInsert = added.map((tx) => ({
          user_id: userId,
          plaid_transaction_id: tx.transaction_id,
          account_id: null, // We'd need to lookup account by plaid_account_id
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

      // Process modified transactions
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

      // Process removed transactions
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
      .eq("plaid_item_id", itemId);
  } catch (error) {
    console.error("Transaction sync error:", error);
  }
}
