# Coding workflow: plan, build, debug, review, refactor

36 skills. **auto** = Claude can invoke it directly with the Skill tool. **manual** = read `../../<name>/SKILL.md` (relative to this file) and follow it, or tell the user to type `/<name>`.

| Skill | Mode | What it does |
|---|---|---|
| `ai-first-engineering` | manual | Engineering operating model for teams where AI agents generate a large share of implementation output. Use when setting team process, review gates, or ownership rules for a… |
| `api-connector-builder` | manual | Build a new API connector or provider by matching the target repo's existing integration pattern exactly. Use when adding one more integration without inventing a second… |
| `code-review` | manual | Review code for actionable defects. Correctness is the core; performance and security are optional sub-cases of the same engine. Anchors on agreements between participants… |
| `code-review-and-quality` | auto | Conducts multi-axis code review. Use before merging any change. Use when reviewing code written by yourself, another agent, or a human. Use when you need to assess code quality… |
| `code-simplification` | manual | Simplifies code for clarity. Use when refactoring code for clarity without changing behavior. Use when code works but is harder to read, maintain, or extend than it should be.… |
| `codebase-onboarding` | auto | Analyze an unfamiliar codebase and generate a structured onboarding guide with architecture map, key entry points, conventions, and a starter CLAUDE.md. Use when joining a new… |
| `codehealth-mcp` | manual | Real-time structural Code Health via CodeScene MCP — review before edits, verify score deltas after changes, gate commits and PRs. Use when reviewing code quality, refactoring,… |
| `codex-build` | manual | Have Codex implement a concrete work order and have Claude independently inspect the final changes. Preserves the explicit Codex builder choice; use claudex-loop for host-based… |
| `codex-review` | manual | Have Codex independently review an existing implementation plan while Claude coordinates a bounded revision loop. For automatic reviewer selection from either host, use… |
| `context-engineering` | manual | Optimizes agent context setup. Use when starting a new session, when agent output quality degrades, when switching between tasks, or when you need to configure rules files and… |
| `debugging-and-error-recovery` | manual | Guides systematic root-cause debugging. Use when tests fail, builds break, something that worked yesterday broke, behavior doesn't match expectations, or you encounter any… |
| `dev-team` | manual | Simulate a collaborative dev team session where multiple role-based personas (PM, Architect, Developer, QA) respond to the same problem together in one session. Use when… |
| `diagnosing-bugs` | manual | Diagnosis loop for hard bugs and performance regressions. Use when the user says "diagnose"/"debug this", or reports something broken/throwing/failing/slow. |
| `diagnosing-superpowers` | manual | Use when a superpowers session went wrong and your human partner wants to know why — repeated work, ignored plans, stumbles, poor results, a skill that didn't fire, "it took… |
| `finishing-a-development-branch` | manual | Use when implementation is complete, all tests pass, and you need to decide how to integrate the work |
| `improve` | manual | Survey any codebase as a senior advisor and produce prioritized, self-contained implementation plans for OTHER models/agents to execute. Strictly read-only on source code —… |
| `improve-codebase-architecture` | manual | Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick. |
| `investigate-first` | manual | Diagnose ambiguous failures before editing. Use for unknown causes, intermittent behavior, performance regressions, or investigations needing evidence-ranked hypotheses. |
| `mattpocock-code-review` | manual | Review the changes since a fixed point (commit, branch, tag, or merge-base) along two axes: Standards (does the code follow this repo's documented coding standards?) and Spec… |
| `mattpocock-retro` | manual | Conduct a retrospective on a coding session. |
| `orch-add-feature` | manual | Orchestrate building a brand-new feature end to end — research, plan, TDD implementation, review, and gated commit — by delegating each phase to the matching ECC agent. Use… |
| `orch-build-mvp` | manual | Orchestrate bootstrapping a working MVP from a design or spec document — ingest the SDD/PRD, plan thin vertical slices, scaffold the first end-to-end slice, then drive a… |
| `orch-change-feature` | manual | Orchestrate altering an existing, working feature to new desired behavior — update its tests to the new spec, change the implementation to match, review, and gated commit. Use… |
| `orch-fix-defect` | manual | Orchestrate fixing a bug — reproduce it as a failing regression test, fix to green, review, and gated commit — by delegating each phase to the matching ECC agent. Use when… |
| `orch-pipeline` | manual | Shared orchestration engine behind the orch-* skill family — the gated Research-Plan-TDD-Review-Commit pipeline, size classifier, agent and command map, and two human gates… |
| `orch-refine-code` | manual | Orchestrate a behavior-preserving refactor — confirm tests are green, restructure without changing behavior, keep tests green, review, and gated commit. Use when the structure… |
| `plankton-code-quality` | manual | Write-time code quality enforcement using Plankton — auto-formatting, linting, and Claude-powered fixes on every file edit via hooks. Use when setting up write-time formatting,… |
| `pr` | manual | Use when writing a PR body. |
| `receiving-code-review` | manual | Use when receiving code review feedback, before implementing suggestions, especially if feedback seems unclear or technically questionable - requires technical rigor and… |
| `requesting-code-review` | manual | Use when completing tasks, implementing major features, or before merging to verify work meets requirements |
| `safe-refactor` | auto | Restructure code while preserving behavior. Use for extraction, consolidation, ownership moves, or cleanup where verification must bracket structural edits. |
| `scaffold-exercises` | manual | Create exercise directory structures with sections, problems, solutions, and explainers that pass linting. Use when user wants to scaffold exercises, create exercise stubs, or… |
| `source-driven-development` | manual | Grounds every implementation decision in official documentation. Use when you want to verify an approach against the official docs before implementing it, or when you want… |
| `systematic-debugging` | auto | Use when encountering any bug, test failure, or unexpected behavior, before proposing fixes |
| `team-builder` | manual | Interactive picker that discovers available agent personas via the claude agents command and agents/ markdown globs, groups them into domains, has the user select up to five,… |
| `wizard` | manual | Generate an interactive bash wizard that walks a human through steps only they can perform. Use when provisioning infrastructure, setting up credentials or CI secrets, walking… |
