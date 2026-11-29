import Link from "next/link";
import { notFound } from "next/navigation";
import { getLevel, levels } from "@/data/levels";
import { SortingGame } from "@/components/SortingGame";

interface PlayPageProps {
  params: Promise<{ levelId: string }>;
}

export function generateStaticParams() {
  return levels.map((level) => ({ levelId: level.id }));
}

export default async function PlayPage({ params }: PlayPageProps) {
  const { levelId } = await params;
  const level = getLevel(levelId);

  if (!level) notFound();

  const levelIndex = levels.findIndex((l) => l.id === levelId);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <nav className="mb-6 text-sm">
        <Link href="/" className="font-bold text-evidence hover:underline">
          ← Back to levels
        </Link>
      </nav>

      <header className="slide-border mb-6 bg-white/90 p-6">
        <span className="text-xs font-bold uppercase text-navy/50">
          Level {levelIndex + 1}
        </span>
        <h1 className="font-display mt-1 text-3xl font-bold text-claim">
          {level.title}
        </h1>
        <p className="mt-2 text-navy/80">{level.subtitle}</p>
        <p className="mt-3 text-sm font-medium text-navy">{level.instructions}</p>
      </header>

      <SortingGame level={level} />

      {levelIndex < levels.length - 1 && (
        <p className="mt-8 text-center">
          <Link
            href={`/play/${levels[levelIndex + 1].id}`}
            className="font-bold text-reasoning hover:underline"
          >
            Next level: {levels[levelIndex + 1].title} →
          </Link>
        </p>
      )}
    </main>
  );
}
