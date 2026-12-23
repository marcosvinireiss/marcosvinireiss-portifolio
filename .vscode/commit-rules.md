# Commit Rules

Generate the commit message strictly in **English** following the Conventional Commits format. Match the level of detail to the scope and impact of the change.

## Format
<type>(<optional scope>): <short summary in lowercase imperative>

- <concise context or key change>
- <concise context or key change>

## Allowed Types
- feat: new feature or initial project setup
- fix: bug fix
- refactor: code restructuring without changing behavior
- chore: maintenance, dependencies, or configuration
- docs: documentation only
- style: formatting, whitespace, CSS/UI polish without logic change
- test: adding or updating tests
- perf: performance improvement

## Scaling Rules (Choose the right size)
1. **Subject-only (Small changes):**
   - Use **no body** for single-purpose, trivial, or self-explanatory changes (typos, minor config tweaks, dependency bumps, small bug fixes, formatting, quick doc edits).
2. **Short body (Medium changes — 2 to 4 bullets):**
   - Add a brief bulleted body when a change introduces a new module, adjusts behavior, or touches multiple areas where the *why* or key decisions aren't obvious from the subject line.
   - Keep bullets concise and focused on **what changed conceptually**, not a file-by-file inventory.
3. **Detailed body (Large changes — 4 to 7 bullets max):**
   - Reserve longer bodies for major features, architectural shifts, or multi-part setups.
   - Group related changes together instead of listing every single modified file (especially skip boilerplate mentions like `package-lock.json`, minor test helpers, or repetitive imports unless critical).

## Rules
1. **Language:** Always write in English (keep domain-specific identifiers, route names, component names, and token names from the diff as-is).
2. **Subject Line:**
   - Start with `<type>` or `<type>(<scope>)` followed by `: ` and a concise summary in lowercase imperative.
   - Keep it under ~72 characters when possible. Do not end with a period.
3. **Body (when included):**
   - Leave one blank line after the subject line.
   - Use `- ` bullets to add **useful context**, design decisions, or notable side effects (e.g., breaking changes, fallbacks, defaults).
   - **Do NOT** list every modified file or prefix every bullet with a file path unless the path itself clarifies something non-obvious.
   - Summarize related changes into one bullet (e.g., "add integration and unit tests for backup rotation" instead of listing every test file and assertion).
   - Avoid restating low-level diff details (exact CSS classes, lockfile hashes, integrity strings, or trivial renames) unless they are the core of the commit.
4. **Accuracy:** Base the message strictly on the provided diff. Never invent changes, files, or context.
5. **Output:** Return **only** the raw commit message—no extra explanations, no markdown code fences, and no surrounding quotes.

## Examples

### Example 1 (Small — Subject Only)
chore(deps): bump node-cron to 4.6.0

### Example 2 (Small — Subject Only)
fix(ui): correct color token typo in NewsMostRead card

### Example 3 (Medium — Concise Context)
chore(ci): add GitHub Actions workflow and Railpack deploy config

- Run lint, typecheck, tests, and build on PRs and pushes to main
- Trigger Coolify webhook deploy only after checks pass on main
- Configure Railpack with Node 24 and run Prisma migrations before startup
- Document pipeline, Coolify settings, and required secrets in README

### Example 4 (Large — Grouped by Intent, Not by File)
feat(monitor): run collection on a cron schedule with graceful shutdown

- Replace one-shot execution with a cron scheduler using an overlap guard
- Record each run (SUCCESS/FAILED) and retry pending notifications even after collection failures
- Suppress notifications on the initial load when the database has no prior records
- Check database connectivity on startup and wait for in-flight runs before disconnecting on SIGINT/SIGTERM
- Add MONITOR_ENABLED=false idle mode and cover scheduler/monitor flows with tests