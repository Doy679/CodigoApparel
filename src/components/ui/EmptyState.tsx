import { Button } from "./Button";

interface EmptyStateProps {
  title: string;
  message?: string;
  action?: { href: string; label: string };
  /** Less vertical space, for an empty state inside a card. */
  compact?: boolean;
}

/** What a list shows when it has nothing in it: an empty cart, no orders, no products. */
export default function EmptyState({ title, message, action, compact = false }: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center gap-6 text-center ${compact ? "py-8" : "py-16 md:py-24"}`}
    >
      <div className="space-y-2">
        <p className="font-display text-2xl font-black uppercase italic leading-none tracking-tighter">
          {title}
        </p>
        {message && <p className="mx-auto max-w-sm text-sm text-neutral-600">{message}</p>}
      </div>
      {action && <Button href={action.href}>{action.label}</Button>}
    </div>
  );
}
