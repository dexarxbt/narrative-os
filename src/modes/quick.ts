import chalk from "chalk";
import { classifyProject } from "../phases/classify.js";
import { generateStoryAngle } from "../phases/story-angle.js";
import { generateContentStrategy } from "../phases/content.js";

interface QuickModeInput {
  projectName: string;
  description: string;
  techStack: string;
}

export async function quickMode(input: QuickModeInput): Promise<string> {
  let output = "";

  output += chalk.bold.cyan("\n🎯 NARRATIVE OS - QUICK MODE (2 MINUTES)\n");
  output += chalk.dim("=".repeat(60)) + "\n";

  // Phase 1: Classify
  output += chalk.yellow("📍 Analyzing project archetype...\n");
  const classification = await classifyProject(
    input.projectName,
    input.description,
    "Solana ecosystem builders",
    input.techStack
  );

  output += chalk.bold(`Archetype: ${classification.archetype}\n`);
  output += `Clarity Score: ${classification.clarityScore}/10\n`;
  output += `${classification.archetypeExplanation}\n\n`;
  if (classification.referenceProjects.length > 0) {
    output += chalk.bold("Reference Projects:\n");
    output += `${classification.referenceProjects.join(", ")}\n\n`;
  }

  // Phase 2: Story Angle
  output += chalk.yellow("💡 Generating your story angle...\n");
  const storyAngle = await generateStoryAngle(
    input.projectName,
    input.description,
    "Solana ecosystem builders",
    classification,
    input.techStack
  );

  output += chalk.bold.green("Your Story Angle:\n");
  output += `"${storyAngle.storyAngle}"\n\n`;

  output += chalk.bold("Narrative Moat:\n");
  output += `${storyAngle.narrativeMoat}\n\n`;

  // Phase 3: First 5 Posts
  output += chalk.yellow("📝 Generating your first 5 posts...\n");
  const content = await generateContentStrategy(
    input.projectName,
    input.description,
    storyAngle,
    classification.archetype
  );

  output += chalk.bold.cyan("\n" + "=".repeat(60) + "\n");
  output += chalk.bold.green("✅ FIRST 5 POSTS (Ready to Post)\n");
  output += chalk.dim("=".repeat(60)) + "\n\n";

  content.examplePosts.slice(0, 5).forEach((post, index) => {
    output += chalk.bold(`Post ${index + 1} - ${post.format}\n`);
    output += chalk.cyan(`"${post.content}"\n\n`);
  });

  output += chalk.dim("\n👇 NEXT STEPS\n");
  output += chalk.dim("1. Copy-paste these posts onto X today\n");
  output += chalk.dim("2. For full 4-week strategy + spaces + AMAs, run:\n");
  output += chalk.gray(`   narrative-os deep --name "${input.projectName}" --description "..." --audience "..." --tech-stack "..."\n`);

  return output;
}
