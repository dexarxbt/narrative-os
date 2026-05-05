#!/usr/bin/env node

import { Command } from "commander";
import chalk from "chalk";
import { quickMode } from "./modes/quick.js";
import { deepMode } from "./modes/deep.js";
import { founderMode } from "./modes/founder.js";

const program = new Command();

program
  .name("narrative-os")
  .description(
    "Build narrative dominance on X from day zero. Agentic skill for Solana projects and founders."
  )
  .version("1.0.0");

program
  .command("quick")
  .description("Quick 2-minute analysis (Story angle + first 5 posts)")
  .option("--name <name>", "Project name (required)")
  .option("--description <description>", "Project description 1-2 sentences (required)")
  .option("--tech-stack <stack>", "Tech stack (optional)")
  .action(async (options) => {
    if (!options.name || !options.description) {
      console.error(
        chalk.red("Error: --name and --description are required")
      );
      process.exit(1);
    }

    try {
      console.log(chalk.bold.cyan("\nRunning NarrativeOS Quick Mode...\n"));
      const result = await quickMode({
        projectName: options.name,
        description: options.description,
        techStack: options.techStack || "Not specified",
      });
      console.log("\n" + result);
    } catch (error) {
      console.error(chalk.red("Error running quick mode:"), error);
      process.exit(1);
    }
  });

program
  .command("deep")
  .description("Deep analysis (Full 4-week strategy + spaces + AMAs)")
  .option("--name <name>", "Project name (required)")
  .option("--description <description>", "Project description (required)")
  .option("--audience <audience>", "Target audience (required)")
  .option("--tech-stack <stack>", "Tech stack (required)")
  .option("--team-background <background>", "Team background (optional)")
  .action(async (options) => {
    if (
      !options.name ||
      !options.description ||
      !options.audience ||
      !options.techStack
    ) {
      console.error(
        chalk.red(
          "Error: --name, --description, --audience, and --tech-stack are required"
        )
      );
      process.exit(1);
    }

    try {
      console.log(chalk.bold.cyan("\nRunning NarrativeOS Deep Mode...\n"));
      const result = await deepMode({
        projectName: options.name,
        description: options.description,
        audience: options.audience,
        techStack: options.techStack,
        teamBackground: options.teamBackground || "Not specified",
      });
      console.log("\n" + result);
    } catch (error) {
      console.error(chalk.red("Error running deep mode:"), error);
      process.exit(1);
    }
  });

program
  .command("founder")
  .description(
    "Founder personal brand analysis (POV + content pillars + voice)"
  )
  .option("--name <name>", "Founder name (required)")
  .option("--building <building>", "What they're building (required)")
  .option("--background <background>", "Background (required)")
  .option("--care-about <topics>", "What they care about (required)")
  .option("--communication-style <style>", "Communication style (required)")
  .action(async (options) => {
    if (
      !options.name ||
      !options.building ||
      !options.background ||
      !options.careAbout ||
      !options.communicationStyle
    ) {
      console.error(chalk.red("Error: All options are required"));
      process.exit(1);
    }

    try {
      console.log(chalk.bold.cyan("\nRunning NarrativeOS Founder Mode...\n"));
      const result = await founderMode({
        founderName: options.name,
        building: options.building,
        background: options.background,
        careAbout: options.careAbout,
        communicationStyle: options.communicationStyle,
      });
      console.log("\n" + result);
    } catch (error) {
      console.error(chalk.red("Error running founder mode:"), error);
      process.exit(1);
    }
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
