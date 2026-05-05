export interface WinnerPattern {
  name: string;
  hackathon: "Renaissance" | "Radar";
  track: string;
  angle: string;
  distributionHint: string;
}

export interface FounderReference {
  name: string;
  role: string;
  archetype: string;
  voiceSignals: string[];
  contentMix: string[];
}

export const colosseumWinnerPatterns: WinnerPattern[] = [
  {
    name: "Ore",
    hackathon: "Renaissance",
    track: "Infrastructure",
    angle: "simple explanation of a hard primitive plus a strong why-now hook",
    distributionHint: "lead with product novelty, then show builder implications",
  },
  {
    name: "High TPS Solana Client",
    hackathon: "Renaissance",
    track: "Infrastructure",
    angle: "technical credibility through performance and engineering depth",
    distributionHint: "post architecture tradeoffs and measurable performance claims",
  },
  {
    name: "Urani",
    hackathon: "Renaissance",
    track: "DeFi",
    angle: "user pain framed through better execution and protection",
    distributionHint: "pair market commentary with specific product mechanics",
  },
  {
    name: "Blockmesh",
    hackathon: "Renaissance",
    track: "DePIN",
    angle: "turn idle resources into value with a broad market story",
    distributionHint: "make the business model legible in one sentence",
  },
  {
    name: "DeTask",
    hackathon: "Renaissance",
    track: "DAO/Community",
    angle: "coordination and labor framed as a product workflow",
    distributionHint: "show the social loop, not just the feature set",
  },
  {
    name: "Reflect",
    hackathon: "Radar",
    track: "DeFi",
    angle: "new financial primitive with a crisp category definition",
    distributionHint: "explain the category first, then the mechanism",
  },
  {
    name: "Txtx",
    hackathon: "Radar",
    track: "Infrastructure",
    angle: "developer workflow improvement with operational clarity",
    distributionHint: "ship runbooks, screenshots, and before-versus-after examples",
  },
  {
    name: "Pregame",
    hackathon: "Radar",
    track: "Consumer",
    angle: "simple consumer behavior plus onchain rails",
    distributionHint: "use vivid use cases and fast product demos",
  },
  {
    name: "Supersize",
    hackathon: "Radar",
    track: "Gaming",
    angle: "high-stakes gameplay and competitive energy",
    distributionHint: "clips, reactions, and social proof matter as much as description",
  },
  {
    name: "FXSwap",
    hackathon: "Radar",
    track: "Payments",
    angle: "clear bridge between real-world finance and stablecoin flows",
    distributionHint: "target payments, treasury, and fintech conversations",
  },
];

export const founderReferences: FounderReference[] = [
  {
    name: "Anatoly Yakovenko",
    role: "Solana co-founder",
    archetype: "The Research Engineer",
    voiceSignals: ["systems thinking", "performance", "developer-first", "plainspoken technical conviction"],
    contentMix: ["technical takes", "developer ecosystem framing", "future interface shifts like AI"],
  },
  {
    name: "Raj Gokal",
    role: "Solana co-founder",
    archetype: "The Product Evangelist",
    voiceSignals: ["consumer imagination", "mobile-first thinking", "ecosystem momentum", "clear positioning"],
    contentMix: ["vision posts", "ecosystem amplification", "product accessibility framing"],
  },
  {
    name: "Lily Liu",
    role: "President, Solana Foundation",
    archetype: "The Ecosystem Statesperson",
    voiceSignals: ["institutional confidence", "production scale", "community signal", "macro framing"],
    contentMix: ["ecosystem narratives", "market positioning", "credibility and scale messaging"],
  },
  {
    name: "Mert Mumtaz",
    role: "Helius co-founder",
    archetype: "The Contrarian Builder",
    voiceSignals: ["sharp opinions", "high-frequency discourse", "technical confidence", "ecosystem debate"],
    contentMix: ["hot takes", "technical rebuttals", "builder commentary"],
  },
  {
    name: "Lucas Bruder",
    role: "Jito Labs co-founder",
    archetype: "The Execution Operator",
    voiceSignals: ["market structure", "protocol execution", "measured conviction", "operator clarity"],
    contentMix: ["infrastructure updates", "market design commentary", "focused ecosystem signals"],
  },
];

export function relatedWinnerPatterns(track: string): WinnerPattern[] {
  const normalized = track.toLowerCase();
  const aliasMap: Record<string, string[]> = {
    infrastructure: ["infrastructure", "developer tooling"],
    "developer tooling": ["infrastructure", "developer tooling"],
    "defi primitive": ["defi", "payments"],
    "consumer app": ["consumer", "gaming"],
    "ai/agent layer": ["infrastructure", "developer tooling", "dao/community"],
    "social/community": ["dao/community", "consumer"],
  };
  const aliases = aliasMap[normalized] ?? [normalized];
  return colosseumWinnerPatterns.filter((pattern) =>
    aliases.some((alias) => pattern.track.toLowerCase().includes(alias))
  );
}
