import chalk from "chalk";
import { classifyProject } from "../phases/classify.js";
import { generateStoryAngle } from "../phases/story-angle.js";
import { generateContentStrategy } from "../phases/content.js";
import { generateDistributionStrategy } from "../phases/distribution.js";

interface DeepModeInput {
  projectName: string;
  description: string;
  audience: string;
  techStack: string;
  teamBackground: string;
}

export async function deepMode(input: DeepModeInput): Promise<string> {
  let output = "";

  output += chalk.bold.magenta("\n🔥 NARRATIVE OS - DEEP MODE (Full Strategy)\n");
  output += chalk.dim("=".repeat(60)) + "\n";

  // Phase 1: Classify
  output += chalk.yellow("📍 Phase 1: Archetype Classification...\n");
  const classification = await classifyProject(
    input.projectName,
    input.description,
    input.audience,
    input.techStack
  );

  output += chalk.bold(`✓ Archetype: ${classification.archetype}\n`);
  output += `Clarity Score: ${classification.clarityScore}/10\n`;
  output += `${classification.archetypeExplanation}\n\n`;
  if (classification.referenceProjects.length > 0) {
    output += chalk.bold("Reference Projects:\n");
    output += `${classification.referenceProjects.join(", ")}\n\n`;
  }

  // Phase 2: Story Angle
  output += chalk.yellow("💡 Phase 2: Positioning & Story Angle...\n");
  const storyAngle = await generateStoryAngle(
    input.projectName,
    input.description,
    input.audience,
    classification,
    input.techStack
  );

  output += chalk.bold.green("Your Story Angle:\n");
  output += `"${storyAngle.storyAngle}"\n`;
  output += chalk.bold("\nNarrative Moat:\n");
  output += `${storyAngle.narrativeMoat}\n\n`;

  // Phase 3: Content Strategy
  output += chalk.yellow("📝 Phase 3: 4-Week Content Strategy...\n");
  const content = await generateContentStrategy(
    input.projectName,
    input.description,
    storyAngle,
    classification.archetype
  );

  output += chalk.bold.cyan("\n4-WEEK CONTENT CALENDAR\n");
  output += chalk.dim("-".repeat(60)) + "\n";

  let currentWeek = 0;
  for (const item of content.contentCalendar) {
    if (item.week !== currentWeek) {
      currentWeek = item.week;
      output += chalk.bold(`\nWEEK ${item.week}\n`);
    }
    output += `  ${item.day} - ${item.format}: ${item.topic}\n`;
    output += chalk.dim(`    (${item.reasoning})\n`);
  }

  // Phase 4: Distribution
  output += chalk.yellow("\n📍 Phase 4: Distribution Strategy...\n");
  const distribution = await generateDistributionStrategy(
    input.projectName,
    storyAngle,
    classification
  );

  output += chalk.bold.cyan("\nX SPACES TO JOIN (with Pre-Written Intros)\n");
  output += chalk.dim("-".repeat(60)) + "\n";

  for (const space of distribution.xSpaces.slice(0, 8)) {
    output += chalk.bold(`${space.name}\n`);
    output += `  📅 ${space.day} @ ${space.time} (hosted by ${space.host})\n`;
    output += chalk.dim(`  Intro: "${space.preset_intro}"\n\n`);
  }

  output += chalk.bold.cyan("\nAMA FORMATS (5 Ready-to-Use Templates)\n");
  output += chalk.dim("-".repeat(60)) + "\n";

  for (const ama of distribution.amaFormats) {
    output += chalk.bold(`${ama.format}\n`);
    output += `  Platform: ${ama.platform}\n`;
    output += `  Lead: ${ama.lead}\n`;
    output += `  Key Points:\n`;
    for (const point of ama.talking_points) {
      output += `    • ${point}\n`;
    }
    output += "\n";
  }

  output += chalk.bold.cyan("\nCOMMUNITY ENGAGEMENT CALENDAR\n");
  output += chalk.dim("-".repeat(60)) + "\n";

  output += chalk.bold("Week 1:\n");
  for (const event of distribution.communityEvents.week_1) {
    output += `  ✓ ${event}\n`;
  }
  output += chalk.bold("\nWeek 2:\n");
  for (const event of distribution.communityEvents.week_2) {
    output += `  ✓ ${event}\n`;
  }
  output += chalk.bold("\nWeek 3:\n");
  for (const event of distribution.communityEvents.week_3) {
    output += `  ✓ ${event}\n`;
  }
  output += chalk.bold("\nWeek 4:\n");
  for (const event of distribution.communityEvents.week_4) {
    output += `  ✓ ${event}\n`;
  }

  // Example posts
  output += chalk.bold.cyan("\n\nFIRST 5 POSTS (Copy-Paste Ready)\n");
  output += chalk.dim("-".repeat(60)) + "\n";

  content.examplePosts.slice(0, 5).forEach((post, index) => {
    output += chalk.bold(`\nPost ${index + 1} - ${post.format}\n`);
    output += chalk.cyan(`"${post.content}"\n`);
  });

  // Engagement playbook
  output += chalk.bold.cyan("\n\nENGAGEMENT PLAYBOOK (Daily Tactics)\n");
  output += chalk.dim("-".repeat(60)) + "\n";

  output += chalk.bold("Daily Tasks:\n");
  for (const task of content.engagementPlaybook.dailyTasks) {
    output += `  ✓ ${task}\n`;
  }

  output += chalk.bold("\nHigh-Value Targets:\n");
  for (const target of content.engagementPlaybook.highValueTargets) {
    output += `  ✓ ${target}\n`;
  }

  output += chalk.bold("\nWeekly Rhythm:\n");
  for (const rhythm of content.engagementPlaybook.weekly_rhythm) {
    output += `  ✓ ${rhythm}\n`;
  }

  output += chalk.bold.green("\n\n✅ STRATEGY COMPLETE\n");
  output += chalk.dim("=".repeat(60)) + "\n";
  output += chalk.dim("Next: Post on X, share your Narrative Archetype,\n");
  output += chalk.dim("and show up in those spaces starting this week.\n\n");

  return output;
}
