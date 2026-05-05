import chalk from "chalk";
interface FounderModeInput {
  founderName: string;
  building: string;
  background: string;
  careAbout: string;
  communicationStyle: string;
}

const voiceArchetypes = [
  {
    name: "The Contrarian",
    signals: ["contrarian", "opinionated", "debate", "critical"],
    style: "short claims, sharp contrasts, clear stakes",
  },
  {
    name: "The Builder-in-Public",
    signals: ["casual", "builder", "shipping", "transparent"],
    style: "specific updates, rough lessons, frequent proof artifacts",
  },
  {
    name: "The Researcher",
    signals: ["researcher", "analytical", "technical", "data"],
    style: "structured explanations, careful claims, receipts before conclusions",
  },
  {
    name: "The Ecosystem Connector",
    signals: ["community", "operator", "partnership", "ecosystem"],
    style: "generous replies, spotlight posts, map-the-network thinking",
  },
  {
    name: "The Storyteller",
    signals: ["story", "storyteller", "creative", "consumer"],
    style: "plain language, scenes from the build, emotional clarity",
  },
  {
    name: "The Operator",
    signals: ["operator", "execution", "growth", "business"],
    style: "decision logs, metrics, tradeoffs, direct asks",
  },
];

function chooseArchetype(input: FounderModeInput) {
  const text = `${input.background} ${input.careAbout} ${input.communicationStyle}`.toLowerCase();
  const ranked = voiceArchetypes.map((archetype) => ({
    archetype,
    score: archetype.signals.filter((signal) => text.includes(signal)).length,
  }));
  ranked.sort((a, b) => b.score - a.score);
  return ranked[0].score > 0 ? ranked[0].archetype : voiceArchetypes[1];
}

function withArticle(phrase: string): string {
  return /^[aeiou]/i.test(phrase.trim()) ? `an ${phrase}` : `a ${phrase}`;
}

function founderBackground(background: string): string {
  return background.toLowerCase().includes("founder") ? background : `${background} founder`;
}

export async function founderMode(input: FounderModeInput): Promise<string> {
  const archetype = chooseArchetype(input);
  const background = founderBackground(input.background);
  const referenceProfiles: Record<string, string> = {
    "The Contrarian": "Mert Mumtaz",
    "The Builder-in-Public": "Raj Gokal",
    "The Researcher": "Anatoly Yakovenko",
    "The Ecosystem Connector": "Lily Liu",
    "The Storyteller": "Raj Gokal and Lily Liu",
    "The Operator": "Lucas Bruder",
  };
  const referenceProfile = referenceProfiles[archetype.name] ?? "";
  const referenceLine = referenceProfile
    ? ` Reference cues from ${referenceProfile} suggest that this voice works best when it stays concrete and repeatable.`
    : "";
  const uniquePov = `${input.founderName} should own the idea that work in ${input.careAbout} only matters when it changes how real builders ship. The account should connect ${background} judgment with the daily reality of building ${input.building}.${referenceLine}`;
  const pillars = [
    `Building notes from ${input.building}`,
    `Strong opinions about ${input.careAbout}`,
    `Lessons from ${withArticle(background)} learning in public`,
    "Useful replies and spotlights for adjacent Solana builders",
  ];
  const posts = [
    `I am building ${input.building} because the current ${input.careAbout} workflow still feels too hard for normal builders. My goal on this account: share the decisions, mistakes, and useful bits while we make it real.`,
    `Founder note: the best feedback is rarely "cool project." It is usually a slightly annoyed builder saying, "I tried this and got stuck here." That is the signal I am looking for this week.`,
    `The more I build in ${input.careAbout}, the more I think distribution is part of the product. If people cannot explain what you do after one post, the product is already carrying extra weight.`,
    `Today in ${input.building}: one thing shipped, one assumption got weaker, and one user sentence gave us better positioning than our own docs.`,
    `A personal rule for this build: post the proof before the polish. Demos, logs, tiny wins, awkward tradeoffs. That is how the right people find the project early.`,
    `If you are building near ${input.careAbout}, I want to compare notes. What workflow still feels needlessly manual, slow, or confusing?`,
    `The founder account should not sound like the project account. The project explains the product. The founder explains the judgment behind it.`,
    `Useful pattern I keep noticing: the projects people remember have a sentence the community can repeat. I am trying to make ${input.building} that legible.`,
    `Not every update needs to be a launch. Sometimes the best post is just: here is the decision, here is the tradeoff, here is what changed after talking to users.`,
    `This week I am looking for three kinds of feedback on ${input.building}: what is unclear, what is exciting, and what you would actually use if it existed tomorrow.`,
  ];

  let output = "";
  output += chalk.bold.cyan("\nNARRATIVE OS - FOUNDER BRAND MODE\n");
  output += chalk.dim("=".repeat(60)) + "\n";
  output += chalk.bold("Founder Archetype\n");
  output += `${archetype.name} - ${archetype.style}\n\n`;
  if (referenceProfile) {
    output += chalk.bold("Reference Profiles\n");
    output += `${referenceProfile}\n\n`;
  }
  output += chalk.bold.green("Unique POV\n");
  output += `${uniquePov}\n\n`;
  output += chalk.bold.cyan("Content Pillars\n");
  pillars.forEach((pillar, index) => {
    output += `${index + 1}. ${pillar}\n`;
  });
  output += chalk.bold.cyan("\nWriting Style Guide\n");
  output += `Use ${withArticle(input.communicationStyle)} voice. Keep posts concrete: one observation, one example, one implication. Avoid copying the project account's launch language. Use jargon only when it helps builders trust the details.\n`;
  output += chalk.bold.cyan("\nWeekly Posting Rhythm\n");
  output += "3 short takes, 1 build log, 1 reply-heavy engagement block, and 1 longer thread or recap each week.\n";
  output += chalk.bold.cyan("\nEngagement Playbook\n");
  output += "Follow founders, devrel leads, sponsors, and prior finalists in the same category. Reply with useful specifics, quote-tweet only when adding a real angle, and join trending conversations through the problem you are solving rather than generic hype.\n";
  output += chalk.bold.green("\nFirst 10 Posts\n");
  posts.forEach((post, index) => {
    output += `\nPost ${index + 1}:\n${post}\n`;
  });
  output += chalk.bold.green("\nFOUNDER BRAND STRATEGY COMPLETE\n");
  return output;
}
