import Link from "next/link";
import type { Level } from "@/lib/types";

interface LevelCardProps {
  level: Level;
  index: number;
}

export function LevelCard({ level, index }: LevelCardProps) {
  return (
    <Link
      href={`/play/${level.id}`}
      className="slide-border group block bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <span className="text-xs font-bold uppercase tracking-wide text-navy/50">
        Level {index + 1}
      </span>
      <h3 className="mt-1 font-display text-xl font-bold text-claim group-hover:underline">
        {level.title}
      </h3>
      <p className="mt-2 text-sm text-navy/80">{level.subtitle}</p>
      <p className="mt-3 text-xs text-navy/60">
        {level.cards.length} cards to sort
      </p>
    </Link>
  );
}
