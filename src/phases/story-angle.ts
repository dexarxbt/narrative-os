import type { Classification } from "./classify.js";
import { relatedWinnerPatterns } from "../data/reference-patterns.js";

export interface StoryAngle {
  storyAngle: string;
  narrativeMoat: string;
  whyItMatters: string;
  targetAudience: string;
}

function compressDescription(description: string): string {
  const trimmed = description.trim().replace(/\s+/g, " ");
  if (trimmed.length <= 150) {
    return trimmed;
  }
  return `${trimmed.slice(0, 147).trim()}...`;
}

function moatFor(classification: Classification, audience: string, techStack: string): string {
  const stackSignal = techStack && techStack !== "Not specified" ? ` with ${techStack}` : "";
  return `${classification.archetype} credibility for ${audience}${stackSignal}`;
}

export async function generateStoryAngle(
  projectName: string,
  description: string,
  audience: string,
  classification: Classification,
  techStack = ""
): Promise<StoryAngle> {
  const shortDescription = compressDescription(description);
  const narrativeMoat = moatFor(classification, audience, techStack);
  const precedent = relatedWinnerPatterns(classification.archetype)[0];
  const precedentLine = precedent
    ? ` Builders in this lane have broken out when they pair ${precedent.angle} with ${precedent.distributionHint}.`
    : "";

  return {
    storyAngle: `${projectName} is building ${shortDescription}. The reason to follow now: this is not just another ${classification.archetype.toLowerCase()} submission, it is a public attempt to own the lane for ${classification.positioning.toLowerCase()}.${precedentLine}`,
    narrativeMoat,
    whyItMatters:
      "Strong hackathon projects win attention when people can repeat the category, the wedge, and the proof in one sentence. This angle gives the team a simple line to reuse across posts, replies, demos, AMAs, and spaces.",
    targetAudience: audience,
  };
}
