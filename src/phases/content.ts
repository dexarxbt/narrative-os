import type { StoryAngle } from "./story-angle.js";
import { relatedWinnerPatterns } from "../data/reference-patterns.js";

export interface ContentCalendarItem {
  week: number;
  day: string;
  format: string;
  topic: string;
  reasoning: string;
}

export interface ExamplePost {
  day: number;
  content: string;
  format: string;
}

export interface Content {
  contentCalendar: ContentCalendarItem[];
  examplePosts: ExamplePost[];
  engagementPlaybook: {
    dailyTasks: string[];
    highValueTargets: string[];
    weekly_rhythm: string[];
  };
}

export async function generateContentStrategy(
  projectName: string,
  description: string,
  storyAngle: StoryAngle,
  archetype: string
): Promise<Content> {
  const referencePatterns = relatedWinnerPatterns(archetype);
  const firstReference = referencePatterns[0];
  const secondReference = referencePatterns[1];
  const contentCalendar: ContentCalendarItem[] = [
    {
      week: 1,
      day: "Monday",
      format: "Founder thread",
      topic: `Why ${projectName} exists and what pain forced the team to build it`,
      reasoning: "Start with the human problem, not the feature list.",
    },
    {
      week: 1,
      day: "Wednesday",
      format: "Short demo post",
      topic: "Show the smallest useful proof with one screenshot, clip, or command",
      reasoning: "Proof beats claims early in a hackathon cycle.",
    },
    {
      week: 1,
      day: "Friday",
      format: "Quote post",
      topic: `Reply to a live ${archetype} conversation and add a specific builder insight`,
      reasoning: "Borrow existing attention without sounding promotional.",
    },
    {
      week: 2,
      day: "Monday",
      format: "Technical breakdown",
      topic: firstReference
        ? `Explain the architecture choice that differentiates you in the same way ${firstReference.name} made its wedge legible`
        : "Explain the architecture decision that makes the project different",
      reasoning: "Technical specificity creates credibility with Solana builders.",
    },
    {
      week: 2,
      day: "Wednesday",
      format: "Community question",
      topic: "Ask target users where the current workflow breaks",
      reasoning: "Good questions create replies and reveal product language.",
    },
    {
      week: 2,
      day: "Friday",
      format: "AMA recap",
      topic: "Summarize what the team learned from a space, call, or demo",
      reasoning: "Turn live distribution into durable social content.",
    },
    {
      week: 3,
      day: "Monday",
      format: "Comparison post",
      topic: "Before vs after: show the old workflow and the new workflow",
      reasoning: "Contrast makes the project legible to people scanning fast.",
    },
    {
      week: 3,
      day: "Wednesday",
      format: "Builder spotlight",
      topic: secondReference
        ? `Highlight a complementary team or ecosystem project, then explain how your category differs from ${secondReference.name}`
        : "Highlight a complementary team, user, or ecosystem project",
      reasoning: "Giving status to others creates high-quality replies and reposts.",
    },
    {
      week: 3,
      day: "Friday",
      format: "Progress update",
      topic: "Publish shipping notes, metric movement, and next milestone",
      reasoning: "Consistency signals the team will keep building after submission.",
    },
    {
      week: 4,
      day: "Monday",
      format: "Vision thread",
      topic: `What happens if ${projectName}'s category becomes normal on Solana`,
      reasoning: "End the month with a bigger world people can attach to.",
    },
    {
      week: 4,
      day: "Wednesday",
      format: "Social proof post",
      topic: "Share user quotes, demo reactions, or judge/community feedback",
      reasoning: "Let other people validate the project before final judging.",
    },
    {
      week: 4,
      day: "Friday",
      format: "Submission recap",
      topic: "Package the story, demo, repo, and next ask in one post",
      reasoning: "Make it effortless for supporters to repost the full narrative.",
    },
  ];

  const examplePosts: ExamplePost[] = [
    {
      day: 1,
      format: "Founder thread",
      content: `We built ${projectName} because ${description}. The bet: ${storyAngle.narrativeMoat} is going to matter more as Solana projects move from demos to real users. Here is what we learned.`,
    },
    {
      day: 2,
      format: "Short take",
      content: `Most hackathon launches explain what they built. Fewer explain why now. For ${projectName}, the why-now is simple: ${storyAngle.storyAngle}`,
    },
    {
      day: 3,
      format: "Proof post",
      content: `Tiny demo, big implication: ${projectName} turns a painful ${archetype.toLowerCase()} workflow into something a builder can understand in minutes. Shipping the rough edge publicly because the feedback loop matters.`,
    },
    {
      day: 4,
      format: "Quote post",
      content: `This is exactly the conversation ${projectName} wants to be part of. The next wave of Solana apps will not win on features alone. They will win when the workflow, story, and distribution all click.`,
    },
    {
      day: 5,
      format: "Ask post",
      content: `If you are building in ${archetype}, what is the one part of the workflow that still feels way too manual? We are using this week to turn real builder pain into the next version of ${projectName}.`,
    },
  ];

  return {
    contentCalendar,
    examplePosts,
    engagementPlaybook: {
      dailyTasks: [
        "Reply to 5 high-context posts from founders, sponsors, and builders in the same category.",
        "Quote-tweet 1 or 2 active conversations with a concrete lesson, not a generic reaction.",
        "Post one proof artifact every 48 hours: screenshot, demo clip, command output, user quote, or architecture note.",
        "Follow and list relevant sponsors, finalists, prior Colosseum winners, and community hosts.",
      ],
      highValueTargets: [
        "Colosseum and Superteam accounts discussing submissions, finalists, demo days, or sponsor tracks.",
        "Solana founders with active replies, not only large accounts.",
        "Sponsor teams whose bounty language overlaps with the project category.",
        "X Spaces hosts, AMA moderators, devrel leads, and ecosystem newsletter writers.",
      ],
      weekly_rhythm: [
        "Monday: publish a strategic or technical anchor post.",
        "Wednesday: run an engagement block around related projects and sponsor threads.",
        "Friday: post a shipping recap with a clear ask for feedback, demos, or reposts.",
        "Weekend: join or host one live discussion and turn it into a recap thread.",
      ],
    },
  };
}
