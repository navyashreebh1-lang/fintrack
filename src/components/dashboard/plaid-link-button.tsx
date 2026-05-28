"use client";

import { useState, useCallback } from "react";
import { usePlaidLink, PlaidLinkOnSuccess } from "react-plaid-link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Landmark, Loader2, Plus } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface PlaidLinkButtonProps {
  onSuccess?: () => void;
}

export function PlaidLinkButton({ onSuccess }: PlaidLinkButtonProps) {
  const [linkToken, setLinkToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isExchanging, setIsExchanging] = useState(false);

  const fetchLinkToken = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/plaid/create-link-token", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Failed to create link token");
      }

      const data = await response.json();
      setLinkToken(data.link_token);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Failed to initialize Plaid";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSuccess: PlaidLinkOnSuccess = useCallback(
    async (publicToken, metadata) => {
      setIsExchanging(true);
      try {
        const response = await fetch("/api/plaid/exchange-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            publicToken,
            institutionId: metadata.institution?.institution_id ?? "",
            institutionName: metadata.institution?.name ?? "",
          }),
        });

        if (!response.ok) {
          throw new Error("Failed to connect bank account");
        }

        const data = await response.json();
        toast.success(
          `Successfully connected ${data.accounts} account${data.accounts !== 1 ? "s" : ""}!`
        );
        onSuccess?.();
      } catch (error: unknown) {
        const message =
          error instanceof Error
            ? error.message
            : "Failed to connect bank account";
        toast.error(message);
      } finally {
        setIsExchanging(false);
        setLinkToken(null);
      }
    },
    [onSuccess]
  );

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess: handleSuccess,
    onExit: () => {
      setLinkToken(null);
    },
  });

  // If we already have a link token, open Plaid Link
  const handleClick = async () => {
    if (linkToken && ready) {
      open();
    } else {
      await fetchLinkToken();
    }
  };

  // Auto-open when token is fetched
  if (linkToken && ready) {
    open();
  }

  return (
    <Button
      id="plaid-link-button"
      onClick={handleClick}
      disabled={isLoading || isExchanging}
      className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-500/25"
    >
      {isLoading || isExchanging ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Plus className="mr-2 h-4 w-4" />
      )}
      {isExchanging ? "Connecting..." : "Connect Bank Account"}
    </Button>
  );
}

