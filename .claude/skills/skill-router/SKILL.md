---
name: skill-router
description: "Pick the best skill(s) for ANY request: coding, debugging, UI design, writing, marketing, SEO, research, documents, slides, video, product or business work. Use at the start of every non-trivial task; it maps the task to the right specialist among ~690 installed skills, most of which can only be reached through this router."
---

# Skill router

About 690 skills are installed next to this one. Only ~56 core skills are auto-invocable; the rest are marked `disable-model-invocation: true` so they don't crowd the skill list. This router is how you reach all of them.

## Procedure

1. **Name the job** in one line: what is being produced (code, a fix, a page, a post, a doc, a plan, a video…) and for whom.
2. **Check the quick picks below.** If one clearly fits, use it.
3. **If nothing fits, or you want the specialist,** open the matching `references/<category>.md` and choose 1–3 skills. Prefer the most specific match (e.g. `react-native-patterns` over `frontend-patterns` for an Expo app).
4. **Run it:**
   - **auto** skills: invoke with the Skill tool.
   - **manual** skills: Read `../<name>/SKILL.md` (the sibling folder next to this router) and follow its instructions as if invoked. Load any files it references the same way.
5. **Tell the user in one short line** which skill(s) you're using and why, e.g. "Using `systematic-debugging` to find the root cause first." If two skills are close calls, mention the alternative so they can redirect you.
6. **Chain skills across stages** of bigger work: plan → build → verify → review (see the flows below).

Skip the router for trivial requests (a quick factual answer, a one-line edit). When the user names a skill, use that one.

## Quick picks

| The user wants to… | Use | Category file |
|---|---|---|
| Shape an idea / new feature before building | `brainstorming` → `writing-plans` | plan |
| Stress-test a plan or decision | `grilling`, `council` (manual), `pre-mortem` (manual) | plan |
| Execute a written plan | `executing-plans` | plan |
| Write code test-first | `test-driven-development` | testing |
| Fix a bug / failing test | `systematic-debugging` | coding |
| Review code or a PR | `code-review-and-quality` | coding |
| Refactor without changing behavior | `safe-refactor` | coding |
| Understand an unfamiliar codebase | `codebase-onboarding` | coding |
| Make it faster | `performance-optimization` | devops |
| Check before saying "done" | `verification-before-completion` | testing |
| React / React Native (Expo) / Postgres work | `react-patterns`, `react-native-patterns`, `postgres-patterns` | stack |
| Database schema change | `database-migrations` | devops |
| Test a web app in a browser | `webapp-testing` | testing |
| Security review, auth, secrets, user input | `security-review`, `threat-model` (manual) | security |
| Health data / HIPAA | `healthcare-phi-compliance`, `hipaa-compliance` | security |
| Make UI look professionally designed | `impeccable`, `frontend-design`, `design-taste-frontend` | design |
| Polish micro-details, animation, feel | `make-interfaces-feel-better`, `motion-patterns` (manual) | design |
| Accessibility | `accessibility` | design |
| Word / PDF / PowerPoint / Excel file | `docx`, `pdf`, `pptx`, `xlsx` | docs |
| Co-write a long document | `doc-coauthoring` | docs |
| Diagram or flowchart | `diagram-design`, `excalidraw-diagram` | docs |
| Research a topic (what people say lately) | `last30days` | research |
| Research from primary sources | `research` | research |
| Blog post / article / newsletter | `article-writing` | content |
| Landing page or marketing copy | `copywriting`, then `cro` | marketing |
| Improve existing copy | `copy-editing` | content |
| Social posts, threads, captions | `social` | content |
| Content plan / what to post | `content-strategy` | content |
| Email sequence / newsletter | `emails` | content |
| Cold outreach | `cold-email` | content |
| SEO / AI-search visibility | `seo-audit`, `ai-seo` | marketing |
| Paid ads | `ads`, `ad-creative` (manual) | marketing |
| Launch something | `launch` | marketing |
| Pricing | `pricing` | business |
| Validate a business idea | `validate-idea` | business |
| Competitors / market | `competitor-analysis`, `market-sizing` (manual) | business |
| Go-to-market | `gtm-strategy` | business |
| PRD / user stories | `create-prd`, `user-stories` | product |
| Understand a video | `watch` | media |
| Make a video with code | `remotion-video-creation` | media |
| AI video prompts (Higgsfield/Seedance) | `seedance-*` (manual) | media |
| Build with the Claude API / an MCP server / a new skill | `claude-api`, `mcp-builder`, `skill-creator` | ai |
| Obsidian notes / knowledge base | `obsidian-markdown` (manual), `wiki` (manual) | notes |
| Content-business pack (scripts, hooks, repurposing, ads) | see `references/content-pack.md` | content-pack |

## Common flows

- **New feature:** `brainstorming` → `writing-plans` → `test-driven-development` while building → `verification-before-completion` → `code-review-and-quality`.
- **Bug:** `systematic-debugging` → regression test via `test-driven-development` → `verification-before-completion`.
- **New page or screen:** `brainstorming` → build → `impeccable` (or `frontend-design`) → `accessibility` → `webapp-testing`.
- **Marketing a launch:** `launch` → `copywriting` → `cro` → `social` + `emails` → `seo-audit`.
- **Content piece:** `content-strategy` → `article-writing` → `copy-editing` → `social` to repurpose.
- **Business idea:** `validate-idea` → `competitor-analysis` → `pricing` → `gtm-strategy`.

## Category files

`references/plan.md`, `coding.md`, `testing.md`, `stack.md`, `design.md`, `security.md`, `devops.md`, `ai.md`, `docs.md`, `research.md`, `content.md`, `marketing.md`, `product.md`, `business.md`, `media.md`, `notes.md`, `meta.md` (Claude setup, token-saving and config tools), `content-pack.md` (optional pack, check it is installed).

## Notes

- Some skills need extra tools or accounts (Codex CLI, Higgsfield, notebooklm-py, Apify…). If a skill says it needs something missing, tell the user what and offer a skill that works without it.
- Never run `setup` from the content pack automatically: it rewrites placeholders across every installed skill.
- Language- or framework-specific skills only apply when the project uses that stack; check the repo first.
