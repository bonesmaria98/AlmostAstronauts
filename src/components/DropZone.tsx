"use client";

import {
  CATEGORY_COLORS,
  CATEGORY_DESCRIPTIONS,
  CATEGORY_LABELS,
  type Category,
  type SortCard,
} from "@/lib/types";
import { SortCard as SortCardComponent } from "./SortCard";

interface DropZoneProps {
  category: Category;
  cards: SortCard[];
  cardFeedback: Record<string, "correct" | "incorrect" | null>;
  selectedCardId: string | null;
  onDrop: (category: Category, cardId: string) => void;
  onTapZone: (category: Category) => void;
  onRemove: (cardId: string) => void;
  onSelect: (cardId: string) => void;
  onDragStart: (cardId: string) => void;
  onDragEnd: () => void;
}

export function DropZone({
  category,
  cards,
  cardFeedback,
  selectedCardId,
  onDrop,
  onTapZone,
  onRemove,
  onSelect,
  onDragStart,
  onDragEnd,
}: DropZoneProps) {
  const colors = CATEGORY_COLORS[category];
  const tapHint = selectedCardId ? "Tap to place selected card" : "";

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${CATEGORY_LABELS[category]} drop zone. ${tapHint}`}
      onClick={() => onTapZone(category)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onTapZone(category);
        }
      }}
      className={`flex min-h-[180px] flex-col rounded-xl border-2 border-dashed p-3 transition ${colors.border} ${colors.bg} ${selectedCardId ? "cursor-pointer ring-2 ring-navy/30" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = "move";
      }}
      onDrop={(e) => {
        e.preventDefault();
        const cardId = e.dataTransfer.getData("text/card-id");
        if (cardId) onDrop(category, cardId);
      }}
    >
      <div className="mb-2 flex items-center gap-2">
        <span
          className={`rounded-full px-3 py-0.5 text-xs font-bold uppercase text-white ${colors.tab}`}
        >
          {CATEGORY_LABELS[category]}
        </span>
      </div>
      <p className="mb-3 text-xs text-navy/70">{CATEGORY_DESCRIPTIONS[category]}</p>
      <div className="flex flex-1 flex-col gap-2">
        {cards.length === 0 ? (
          <p className="flex flex-1 items-center justify-center text-center text-xs italic text-navy/50">
            Drop cards here
          </p>
        ) : (
          cards.map((card) => (
            <div key={card.id} className="group relative">
              <SortCardComponent
                card={card}
                feedback={cardFeedback[card.id] ?? null}
                selected={selectedCardId === card.id}
                onSelect={onSelect}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
              />
              <button
                type="button"
                onClick={() => onRemove(card.id)}
                className="absolute -right-1 -top-1 hidden h-5 w-5 items-center justify-center rounded-full bg-navy text-xs text-white group-hover:flex"
                aria-label="Move card back to unsorted"
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
