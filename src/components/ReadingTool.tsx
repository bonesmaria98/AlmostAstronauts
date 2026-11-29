import { CATEGORY_LABELS, type Category } from "@/lib/types";

const TABS: Category[] = ["claim", "evidence", "reasoning"];

const TAB_CLASS: Record<Category, string> = {
  claim: "bg-claim",
  evidence: "bg-evidence",
  reasoning: "bg-reasoning",
};

export function ReadingTool() {
  return (
    <aside className="slide-border bg-white p-5">
      <h2 className="text-lg font-bold text-navy">Our Reading + Writing Tool</h2>
      <div className="mt-3 flex gap-2">
        {TABS.map((tab) => (
          <span
            key={tab}
            className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide text-white ${TAB_CLASS[tab]}`}
          >
            {CATEGORY_LABELS[tab]}
          </span>
        ))}
      </div>
      <div className="accent-bar-left mt-4 rounded bg-gray-100 p-4 text-sm italic text-navy/90">
        <p>The author&apos;s claim is ___.</p>
        <p className="mt-2">One piece of evidence is ___.</p>
        <p className="mt-2">This matters because ___.</p>
      </div>
      <p className="accent-bar-left mt-3 text-sm italic text-navy/80">
        Later, in writing, connect at least 2 pieces of evidence to 1 clear
        claim.
      </p>
    </aside>
  );
}
