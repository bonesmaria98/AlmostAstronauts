"use client";

import { useCallback, useMemo, useState } from "react";
import type { Category, Level, SortCard } from "@/lib/types";
import { DropZone } from "./DropZone";
import { SortCard as SortCardComponent } from "./SortCard";

const CATEGORIES: Category[] = ["claim", "evidence", "reasoning"];

type Placements = Record<Category, string[]>;

function emptyPlacements(): Placements {
  return { claim: [], evidence: [], reasoning: [] };
}

function getCardById(cards: SortCard[], id: string): SortCard | undefined {
  return cards.find((c) => c.id === id);
}

interface SortingGameProps {
  level: Level;
}

export function SortingGame({ level }: SortingGameProps) {
  const [placements, setPlacements] = useState<Placements>(emptyPlacements);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const unsortedIds = useMemo(() => {
    const placed = new Set([
      ...placements.claim,
      ...placements.evidence,
      ...placements.reasoning,
    ]);
    return level.cards.filter((c) => !placed.has(c.id)).map((c) => c.id);
  }, [level.cards, placements]);

  const unsortedCards = unsortedIds
    .map((id) => getCardById(level.cards, id))
    .filter((c): c is SortCard => Boolean(c));

  const cardsInZone = useCallback(
    (category: Category) =>
      placements[category]
        .map((id) => getCardById(level.cards, id))
        .filter((c): c is SortCard => Boolean(c)),
    [level.cards, placements],
  );

  const placeCard = (category: Category, cardId: string) => {
    setChecked(false);
    setScore(null);
    setSelectedCardId(null);
    setPlacements((prev) => {
      const next: Placements = {
        claim: prev.claim.filter((id) => id !== cardId),
        evidence: prev.evidence.filter((id) => id !== cardId),
        reasoning: prev.reasoning.filter((id) => id !== cardId),
      };
      next[category] = [...next[category], cardId];
      return next;
    });
  };

  const handleDrop = (category: Category, cardId: string) => {
    placeCard(category, cardId);
  };

  const handleTapZone = (category: Category) => {
    if (selectedCardId) placeCard(category, selectedCardId);
  };

  const handleSelect = (cardId: string) => {
    setSelectedCardId((prev) => (prev === cardId ? null : cardId));
  };

  const handleRemove = (cardId: string) => {
    setChecked(false);
    setScore(null);
    setPlacements((prev) => ({
      claim: prev.claim.filter((id) => id !== cardId),
      evidence: prev.evidence.filter((id) => id !== cardId),
      reasoning: prev.reasoning.filter((id) => id !== cardId),
    }));
  };

  const cardFeedback = useMemo(() => {
    const map: Record<string, "correct" | "incorrect" | null> = {};
    if (!checked) return map;

    for (const card of level.cards) {
      const placedCategory = CATEGORIES.find((cat) =>
        placements[cat].includes(card.id),
      );
      if (!placedCategory) {
        map[card.id] = null;
      } else {
        map[card.id] =
          placedCategory === card.correctCategory ? "correct" : "incorrect";
      }
    }
    return map;
  }, [checked, level.cards, placements]);

  const handleCheck = () => {
    let correct = 0;
    for (const card of level.cards) {
      const placedCategory = CATEGORIES.find((cat) =>
        placements[cat].includes(card.id),
      );
      if (placedCategory === card.correctCategory) correct++;
    }
    setScore(correct);
    setChecked(true);
  };

  const handleReset = () => {
    setPlacements(emptyPlacements());
    setSelectedCardId(null);
    setChecked(false);
    setScore(null);
  };

  const allPlaced = unsortedIds.length === 0;
  const perfect = score === level.cards.length;

  return (
    <div className="space-y-6">
      <details className="slide-border bg-white/90 p-4 open:pb-4">
        <summary className="cursor-pointer font-bold text-navy">
          Source text excerpt (click to open)
        </summary>
        <blockquote className="accent-bar-left mt-3 text-sm leading-relaxed text-navy/90">
          {level.sourceExcerpt}
        </blockquote>
        <cite className="mt-2 block text-xs not-italic text-navy/60">
          {level.sourceCitation}
        </cite>
      </details>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_2fr]">
        <section className="slide-border bg-white/90 p-4">
          <h3 className="font-bold text-navy">
            Unsorted ({unsortedCards.length})
          </h3>
          <p className="mb-3 text-xs text-navy/70">
            Drag each card into a column — or tap a card, then tap a column
            (works on Chromebooks and iPads).
          </p>
          <div className="flex flex-col gap-2 min-h-[120px]">
            {unsortedCards.length === 0 ? (
              <p className="text-sm italic text-navy/50">
                All cards sorted! Tap Check Answers.
              </p>
            ) : (
              unsortedCards.map((card) => (
                <SortCardComponent
                  key={card.id}
                  card={card}
                  feedback={cardFeedback[card.id] ?? null}
                  selected={selectedCardId === card.id}
                  onSelect={handleSelect}
                  onDragStart={() => {}}
                  onDragEnd={() => {}}
                />
              ))
            )}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {CATEGORIES.map((category) => (
            <DropZone
              key={category}
              category={category}
              cards={cardsInZone(category)}
              cardFeedback={cardFeedback}
              selectedCardId={selectedCardId}
              onDrop={handleDrop}
              onTapZone={handleTapZone}
              onRemove={handleRemove}
              onSelect={handleSelect}
              onDragStart={() => {}}
              onDragEnd={() => {}}
            />
          ))}
        </section>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCheck}
          disabled={!allPlaced}
          className="rounded-lg bg-navy px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy/90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Check Answers
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-lg border-2 border-navy px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-navy/5"
        >
          Start Over
        </button>
        {checked && score !== null && (
          <p
            className={`text-sm font-bold ${perfect ? "text-reasoning" : "text-claim"}`}
            role="status"
          >
            {perfect
              ? "Perfect! You sorted every card correctly."
              : `You got ${score} of ${level.cards.length} correct. Fix the red-ring cards and try again.`}
          </p>
        )}
      </div>
    </div>
  );
}
