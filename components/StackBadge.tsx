import type { ReactNode } from "react";

export type StackItem = {
  name: string;
  icon: ReactNode;
};

export function StackBadge({ item }: { item: StackItem }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:border-stone-300">
      <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center text-stone-600" aria-hidden="true">
        {item.icon}
      </span>
      <span>{item.name}</span>
    </span>
  );
}