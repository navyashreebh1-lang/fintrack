import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CardTransition } from "./transitions";
import Link from "next/link";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionHref,
  onAction,
}: EmptyStateProps) {
  return (
    <CardTransition className="flex flex-col items-center justify-center p-8 md:p-12 text-center rounded-xl border border-dashed border-slate-700 bg-slate-900/50">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-800 border border-slate-700 mb-6">
        <Icon className="h-8 w-8 text-indigo-400" />
      </div>
      <h3 className="text-xl font-semibold text-slate-100 mb-2">{title}</h3>
      <p className="text-sm text-slate-400 max-w-sm mb-8">{description}</p>
      
      {actionLabel && (actionHref ? (
        <Link href={actionHref}>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
            {actionLabel}
          </Button>
        </Link>
      ) : (
        <Button onClick={onAction} className="bg-indigo-600 hover:bg-indigo-700 text-white">
          {actionLabel}
        </Button>
      ))}
    </CardTransition>
  );
}
