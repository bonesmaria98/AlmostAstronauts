export type Category = "claim" | "evidence" | "reasoning";

export interface SortCard {
  id: string;
  text: string;
  correctCategory: Category;
}

export interface Level {
  id: string;
  title: string;
  subtitle: string;
  instructions: string;
  sourceExcerpt: string;
  sourceCitation: string;
  cards: SortCard[];
}

export const CATEGORY_LABELS: Record<Category, string> = {
  claim: "Claim",
  evidence: "Evidence",
  reasoning: "Reasoning",
};

export const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  claim: "A main idea or point the author wants readers to believe.",
  evidence: "Facts, details, or quotations from the text that support a claim.",
  reasoning:
    "Your explanation of how the evidence proves the claim — the “so what.”",
};

export const CATEGORY_COLORS: Record<
  Category,
  { bg: string; border: string; text: string; tab: string }
> = {
  claim: {
    bg: "bg-claim/10",
    border: "border-claim",
    text: "text-claim",
    tab: "bg-claim",
  },
  evidence: {
    bg: "bg-evidence/10",
    border: "border-evidence",
    text: "text-evidence",
    tab: "bg-evidence",
  },
  reasoning: {
    bg: "bg-reasoning/10",
    border: "border-reasoning",
    text: "text-reasoning",
    tab: "bg-reasoning",
  },
};
