import { relatedWinnerPatterns } from "../data/reference-patterns.js";

export interface Classification {
  archetype: string;
  archetypeName: string;
  clarityScore: number;
  archetypeExplanation: string;
  positioning: string;
  keywords: string[];
  referenceProjects: string[];
}

const archetypes = [
  {
    key: "Infrastructure",
    name: "The Backbone",
    keywords: [
      "rpc",
      "validator",
      "storage",
      "indexer",
      "protocol",
      "compression",
      "security",
      "infra",
      "oracle",
      "sdk",
    ],
    positioning: "reliable, scalable, trusted foundations for teams building on Solana",
  },
  {
    key: "DeFi Primitive",
    name: "The Efficient Engine",
    keywords: [
      "defi",
      "swap",
      "lend",
      "yield",
      "liquidity",
      "vault",
      "perps",
      "amm",
      "risk",
      "stablecoin",
    ],
    positioning: "better capital movement with sharper risk, speed, or access",
  },
  {
    key: "Consumer App",
    name: "The Mainstream Play",
    keywords: [
      "consumer",
      "mobile",
      "game",
      "gaming",
      "creator",
      "social",
      "wallet",
      "nft",
      "marketplace",
      "community",
    ],
    positioning: "products ordinary people can understand, try, and share",
  },
  {
    key: "Developer Tooling",
    name: "The Force Multiplier",
    keywords: [
      "developer",
      "tool",
      "framework",
      "api",
      "cli",
      "debug",
      "testing",
      "typescript",
      "rust",
      "anchor",
    ],
    positioning: "faster, safer, less blocked Solana development",
  },
  {
    key: "AI/Agent Layer",
    name: "The Intelligence Layer",
    keywords: [
      "ai",
      "agent",
      "agentic",
      "automation",
      "model",
      "llm",
      "copilot",
      "workflow",
      "autonomous",
      "skill",
    ],
    positioning: "Solana workflows that agents can reason about and execute",
  },
  {
    key: "Social/Community",
    name: "The Movement",
    keywords: [
      "dao",
      "community",
      "identity",
      "reputation",
      "social",
      "governance",
      "membership",
      "creator",
      "culture",
      "coordination",
    ],
    positioning: "reasons for people to gather, contribute, and keep returning",
  },
];

function tokenize(...values: string[]): string[] {
  return values
    .join(" ")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

export async function classifyProject(
  projectName: string,
  description: string,
  audience: string,
  techStack: string
): Promise<Classification> {
  const tokens = tokenize(projectName, description, audience, techStack);
  const text = tokens.join(" ");

  const scored = archetypes.map((archetype) => {
    const matches = archetype.keywords.filter((keyword) => text.includes(keyword));
    return { archetype, matches, score: matches.length };
  });

  scored.sort((a, b) => b.score - a.score);
  const best = scored[0];
  const fallback = archetypes.find((item) => item.key === "AI/Agent Layer") ?? archetypes[0];
  const selected = best.score > 0 ? best.archetype : fallback;
  const matches = best.score > 0 ? best.matches : ["agentic", "skill"];
  const signalCount = new Set(tokens).size;
  const clarityScore = Math.max(
    5,
    Math.min(10, 6 + matches.length + (signalCount > 24 ? 1 : 0))
  );

  return {
    archetype: selected.key,
    archetypeName: selected.name,
    clarityScore,
    keywords: matches,
    positioning: selected.positioning,
    referenceProjects: relatedWinnerPatterns(selected.key)
      .slice(0, 3)
      .map((pattern) => pattern.name),
    archetypeExplanation: `${projectName} maps to ${selected.key} because its strongest signals are ${matches
      .slice(0, 4)
      .join(", ")}. Reference projects from recent Colosseum cycles in this lane include ${relatedWinnerPatterns(
      selected.key
    )
      .slice(0, 3)
      .map((pattern) => pattern.name)
      .join(", ")}. The social angle should make the category obvious first, then show the specific wedge that only this team can own.`,
  };
}
