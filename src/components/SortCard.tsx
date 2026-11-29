"use client";

import type { SortCard as SortCardType } from "@/lib/types";

interface SortCardProps {
  card: SortCardType;
  feedback?: "correct" | "incorrect" | null;
  selected?: boolean;
  onSelect?: (cardId: string) => void;
  onDragStart: (cardId: string) => void;
  onDragEnd: () => void;
}

export function SortCard({
  card,
  feedback,
  selected,
  onSelect,
  onDragStart,
  onDragEnd,
}: SortCardProps) {
  const feedbackRing =
    feedback === "correct"
      ? "ring-2 ring-reasoning"
      : feedback === "incorrect"
        ? "ring-2 ring-claim"
        : selected
          ? "ring-2 ring-navy"
          : "";

  return (
    <div
      draggable
      onClick={() => onSelect?.(card.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(card.id);
        }
      }}
      onDragStart={(e) => {
        e.dataTransfer.setData("text/card-id", card.id);
        e.dataTransfer.effectAllowed = "move";
        onDragStart(card.id);
      }}
      onDragEnd={onDragEnd}
      className={`cursor-grab rounded-lg border border-navy/20 bg-white px-4 py-3 text-sm shadow-sm active:cursor-grabbing ${feedbackRing}`}
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      aria-label={`Sort card: ${card.text}`}
    >
      {card.text}
    </div>
  );
}
