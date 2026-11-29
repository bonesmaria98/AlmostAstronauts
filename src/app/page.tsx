import Link from "next/link";
import { levels } from "@/data/levels";
import { LevelCard } from "@/components/LevelCard";
import { ReadingTool } from "@/components/ReadingTool";
import { VocabPanel } from "@/components/VocabPanel";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-8 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-navy/60">
          5th Grade · Informational Text
        </p>
        <h1 className="font-display mt-2 text-4xl font-bold text-claim md:text-5xl">
          Claim · Evidence · Reasoning
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-navy/80">
          Sort sentences from{" "}
          <em>Almost Astronauts: 13 Women Who Dared to Dream</em>. Decide
          what is a claim, what is evidence from the text, and what is your
          reasoning.
        </p>
      </header>

      <div className="mb-10 grid gap-6 lg:grid-cols-2">
        <VocabPanel />
        <ReadingTool />
      </div>

      <section>
        <h2 className="font-display mb-4 text-2xl font-bold text-claim">
          Choose a level
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {levels.map((level, i) => (
            <LevelCard key={level.id} level={level} index={i} />
          ))}
        </div>
      </section>

      <footer className="mt-10 flex flex-wrap justify-center gap-4 text-sm">
        <Link
          href="/read"
          className="font-bold text-evidence underline-offset-2 hover:underline"
        >
          Read full excerpt passages →
        </Link>
      </footer>

      <p className="mt-8 text-center text-xs text-navy/50">
        Based on excerpts from Tanya Lee Stone&apos;s Almost Astronauts, for
        classroom use.
      </p>
    </main>
  );
}
