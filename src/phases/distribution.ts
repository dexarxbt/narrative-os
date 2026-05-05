import type { Classification } from "./classify.js";
import type { StoryAngle } from "./story-angle.js";
import { relatedWinnerPatterns } from "../data/reference-patterns.js";

export interface Distribution {
  xSpaces: Array<{
    name: string;
    day: string;
    time: string;
    host: string;
    preset_intro: string;
  }>;
  amaFormats: Array<{
    format: string;
    platform: string;
    lead: string;
    talking_points: string[];
  }>;
  communityEvents: {
    week_1: string[];
    week_2: string[];
    week_3: string[];
    week_4: string[];
  };
}

const solanaSpacesRegistry = [
  {
    name: "Solana Builders Weekly",
    day: "Monday",
    time: "16:00 UTC",
    host: "@solana_devs",
    archetypes: ["All"],
  },
  {
    name: "Superteam Earn Builder Office Hours",
    day: "Tuesday",
    time: "15:00 UTC",
    host: "@SuperteamEarn",
    archetypes: ["All"],
  },
  {
    name: "Colosseum Hackathon Demos",
    day: "Wednesday",
    time: "17:00 UTC",
    host: "@colosseum",
    archetypes: ["All"],
  },
  {
    name: "Solana AI and Agents",
    day: "Thursday",
    time: "18:00 UTC",
    host: "@sagapad",
    archetypes: ["AI/Agent Layer", "Developer Tooling"],
  },
  {
    name: "Solana Infrastructure Roundtable",
    day: "Tuesday",
    time: "19:00 UTC",
    host: "@heliuslabs",
    archetypes: ["Infrastructure", "Developer Tooling"],
  },
  {
    name: "Consumer Crypto Jam",
    day: "Friday",
    time: "16:00 UTC",
    host: "@solana",
    archetypes: ["Consumer App", "Social/Community"],
  },
  {
    name: "DeFi Builder Session",
    day: "Thursday",
    time: "20:00 UTC",
    host: "@superteam",
    archetypes: ["DeFi Primitive"],
  },
  {
    name: "Founder Build-in-Public Hour",
    day: "Saturday",
    time: "14:00 UTC",
    host: "@buildspace",
    archetypes: ["All"],
  },
];

export async function generateDistributionStrategy(
  projectName: string,
  storyAngle: StoryAngle,
  classification: Classification
): Promise<Distribution> {
  const patternHint = relatedWinnerPatterns(classification.archetype)[0];
  const relevantSpaces = solanaSpacesRegistry.filter(
    (space) =>
      space.archetypes.includes("All") ||
      space.archetypes.includes(classification.archetype)
  );

  const xSpaces = relevantSpaces.map((space) => ({
    name: space.name,
    day: space.day,
    time: space.time,
    host: space.host,
    preset_intro: `Thanks for hosting. I am building ${projectName}, focused on ${storyAngle.narrativeMoat}. The question I am exploring with Solana builders: what has to become easier before this category reaches the next wave of users?${patternHint ? ` Recent winners like ${patternHint.name} showed this lane gets attention when the wedge is obvious fast.` : ""}`,
  }));

  return {
    xSpaces,
    amaFormats: [
      {
        format: "Problem, Proof, Roadmap",
        platform: "X Space or Discord stage",
        lead: "Founder",
        talking_points: [
          "The specific user pain that started the project",
          "A short demo or workflow before/after",
          "What the team learned during the hackathon",
          "What feedback or integrations the team wants next",
        ],
      },
      {
        format: "Technical Deep Dive",
        platform: "Solana developer community call",
        lead: "Technical founder or lead engineer",
        talking_points: [
          "Architecture choices and tradeoffs",
          "Why Solana-specific constraints shaped the design",
          "Security, reliability, and edge cases",
          "How another builder can try or extend it",
        ],
      },
      {
        format: "Founder Story",
        platform: "Personal X Space",
        lead: "Founder",
        talking_points: [
          "Why this problem was personal enough to build",
          "The moment the team knew the idea had a wedge",
          "What changed after talking to users",
          "The public commitment for the next 30 days",
        ],
      },
      {
        format: "Ecosystem Collaboration AMA",
        platform: "Partner community or sponsor channel",
        lead: "Founder plus partner builder",
        talking_points: [
          "Where the project complements existing Solana tools",
          "Integration ideas for adjacent teams",
          "Open requests for collaborators",
          "Shared roadmap opportunities",
        ],
      },
      {
        format: "User Feedback Session",
        platform: "Discord, Telegram, or live demo call",
        lead: "Product or community lead",
        talking_points: [
          "Three workflows users should test",
          "What feedback is most valuable",
          "How reported issues will be handled",
          "How early supporters will be credited",
        ],
      },
    ],
    communityEvents: {
      week_1: [
        "Join two broad Colosseum or Superteam conversations and introduce the project with the one-line story angle.",
        "Reply to 20 related submissions with useful category-specific feedback.",
        "Book one demo slot with a sponsor, devrel lead, or adjacent founder.",
      ],
      week_2: [
        "Host a 30-minute problem/proof/roadmap space.",
        "Publish an AMA recap and tag every project or person who contributed a useful question.",
        "Collaborate on one thread with a complementary Solana team.",
      ],
      week_3: [
        "Turn user feedback into a before/after post and a short demo clip.",
        "Join a technical deep dive or developer office-hours session.",
        "Ask three prior finalists what would make the pitch sharper.",
      ],
      week_4: [
        "Publish the final submission recap with demo, repo, SagaPad skill link, and next ask.",
        "Run one founder-led feedback session for late supporters.",
        "Thank and quote the best community feedback to create social proof before judging.",
      ],
    },
  };
}
