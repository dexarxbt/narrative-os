---
name: narrative-os
author: dexarxbt
description: Agentic X strategy skill for Colosseum and Solana founders. Generates project social playbooks, founder personal brand playbooks, content calendars, X Spaces and AMA plans, engagement strategy, and ready-to-post examples.
category: Colosseum Hackathon
tags: [solana, colosseum, sagapad, x-strategy, founder-brand, content]
repository: https://github.com/dexarxbt/narrative-os
version: 1.0.0
topics: ["Hackathon Project Social Playbook", "Founder Personal Brand Playbook"]
---

# NarrativeOS

NarrativeOS helps Solana hackathon projects and founders build a credible X presence from day zero.

> For a deep dive into the research and reference patterns used by this skill (derived from past Colosseum winners like Ore, Reflect, and Supersize), refer to `BREAKOUT_MODELS.md` in this directory.

## What It Does

The skill turns a short project or founder profile into an actionable social strategy:

- Archetype classification
- Core story angle
- Narrative moat
- 4-week X content plan
- X Spaces, AMAs, and community events to join
- Engagement strategy for replies, quote-tweets, and live conversations
- First 5 project posts or first 10 founder posts

## Topic 1: Hackathon Project Social Playbook

### Input

- Project name
- What the project does
- Who it is for
- Tech stack
- Team background, optional

### Output

- Core story angle
- First 4 weeks of content
- X Spaces, AMAs, and Solana community events
- Engagement playbook
- First 5 posts written out

### Command

```bash
npx narrative-os deep \
  --name "YourProject" \
  --description "What it does" \
  --audience "Who it is for" \
  --tech-stack "Rust, Anchor, TypeScript" \
  --team-background "Optional team context"
```

## Topic 2: Founder Personal Brand Playbook

### Input

- Founder name
- What they are building
- Founder background
- What they care about most
- Natural communication style

### Output

- Unique POV
- 3 to 4 content pillars
- Writing style guide
- Weekly posting rhythm
- Engagement playbook
- First 10 posts in the founder's voice

### Command

```bash
npx narrative-os founder \
  --name "Ada" \
  --building "AI agent skills for Solana" \
  --background "technical founder" \
  --care-about "AI agents and developer tooling" \
  --communication-style "analytical but casual"
```
