import {
  CATEGORY_DESCRIPTIONS,
  CATEGORY_LABELS,
  type Category,
} from "@/lib/types";

const VOCAB_EXTRA = [
  {
    term: "Objectivity",
    definition: "Looking at something based on facts, not emotion.",
  },
  {
    term: "Representation",
    definition: "Who is included, centered, or left out in a story.",
  },
] as const;

const CER_ORDER: Category[] = ["claim", "evidence", "reasoning"];

export function VocabPanel() {
  return (
    <section className="slide-border bg-white/80 p-5">
      <h2 className="font-display text-2xl font-bold text-claim">
        Words we need for today
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CER_ORDER.map((cat) => (
          <div
            key={cat}
            className="rounded-lg border border-navy/15 bg-cream p-3"
          >
            <h3 className="font-bold text-navy">{CATEGORY_LABELS[cat]}</h3>
            <p className="mt-1 text-sm text-navy/80">
              {CATEGORY_DESCRIPTIONS[cat]}
            </p>
          </div>
        ))}
        {VOCAB_EXTRA.map(({ term, definition }) => (
          <div
            key={term}
            className="rounded-lg border border-navy/15 bg-cream p-3"
          >
            <h3 className="font-bold text-navy">{term}</h3>
            <p className="mt-1 text-sm text-navy/80">{definition}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
