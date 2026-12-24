---
name: project-structure
description: >
  House rules for how every project folder is organized, built on the ICM method. Use when
  starting a project, deciding where a file goes, tidying or auditing a folder or repo, setting
  up a repeating process (video episodes, proposals, billings, lessons, research), or when
  someone asks for "our structure", "ICM", or "organize this". Read this before icm-architect:
  it says which parts apply here.
---

# Project structure

ICM is the method; this file is how we apply it. Where the two differ, this file wins, and the reason is given under "Where we differ".

The idea in one line: a new session opens the folder, knows where it is, opens only what the task needs, and can tell the current state from the files.

## Every project

| Path | Holds | ICM role |
|---|---|---|
| `CLAUDE.md` | What this is, where to go for each task, rules that must not break. Under 80 lines | Entry (catalog) |
| `HANDOFF.md` | Current state, next step, waiting on whom. Under 60 lines, replaced, never appended | Status |
| `SKILLS.md` | Which skill or tool for which task | Catalog |
| `context/` | Stable reference: formulas, prices, specs, formats, voice, decisions, history | Factory (`_shared/`) |
| `.claude/skills/`, `.claude/agents/` | Skills and helpers only this project uses | Tools |
| `plugins/` | A plugin made for this project. Installed ones are only switched on or off in `.claude/settings.json` | Tools |
| `_templates/` | Blank starters. New work is a copy, not a blank page | Templates |
| `_archive/` | Superseded files. Moved here, never deleted | Dead |

Create a folder when its first file exists, not before. An `NN-` numbered archive that already exists (`99-archive/`) stays as it is.

## Then the shape that fits the work

| The work | Form | Shape |
|---|---|---|
| The same steps every time, a deliverable each time: video episodes, proposals, billings | Pipeline | `stages/01_<name>/`, `02_<name>/`, each with a `CONTEXT.md` and `output/` |
| Things that pile up and get looked up: leads, clients, lessons, suppliers | Record library | `records/<name>/`, copied from `_templates/`, each with a `status:` line |
| Research and knowledge that later work is built from | Knowledge bundle | One topic per file, sources cited, a short page on top that routes |
| An app or calculator | App | Source code keeps the layout its framework expects. Only the documents follow this file |
| How a whole company works | Context map | See icm-architect `references/forms.md` |
| A large codebase nobody holds in their head | System map | See icm-architect `references/system-map.md` |

Used once or twice? No shape: a prompt is enough. Add stages only after the steps have really repeated.

## A stage

Copy `assets/templates/stage-CONTEXT.md` from icm-architect. It names the exact input files, the steps, the output file, and **one check** that must pass before the next stage. A person's check stays a person's: anything sent, published, paid or signed waits for the owner.

When the same pipeline runs many times and each result is kept (episodes, proposals), the contracts stay in `stages/` and each run gets its own folder, named for what it is: `episodes/ep24/01_research/`. A run folder holds only that run's files, never a contract or a script.

Shared parts (scripts, templates, styles) live once in `context/` or `_templates/`, not copied into each run. If a run needs a change, change the shared part, or pass it as a setting.

## Rules

1. **One home per fact.** Prices, terms, contact details and rules are written once and linked. A second copy needs a reason, and says where the master is.
2. **Route with links.** In `CLAUDE.md`, `HANDOFF.md` and READMEs make the file name a markdown link, not only a name in backticks, so the checker can prove it opens.
3. **Load only what the task needs.** Entry file, one contract and its inputs stay under about 8,000 tokens. Search long reference files instead of reading them whole.
4. **State is in files,** never only in a chat. End real work by replacing `HANDOFF.md`.
5. **Private stays private.** Client files, leads, payroll, contracts and supplier costs never go to a public repository. Check visibility before the first push.
6. **One line of work, one branch, merged soon.** `HANDOFF.md` names any branch holding work that `main` lacks.

## Moving existing files

1. List the files and mark each: catalog, contract, factory, product or dead.
2. Find what points at each one: links, code, settings, scripts, scheduled tasks, other projects, chat projects.
3. Show the map (old path, new path, what refers to it) and get a yes, unless the owner already gave it.
4. Move with `git mv`, update every reference in the same commit, and run the project's tests before and after.
5. Never move app source, a live database, or a file another session is working on.

## Check before calling it done

- `python -I <icm-architect skill folder>/scripts/links.py <project>` reports 0 broken. Zero links *checked* is not a pass; it means nothing is linked.
- Walk it cold: from `CLAUDE.md`, can a new session find the current state and the right file for the task in two more reads?
- Is any fact in two places? Is any routing file carrying content?

## Where we differ from ICM, and why

| ICM | Here | Why |
|---|---|---|
| `AGENTS.md` is the entry file | `CLAUDE.md` is | Every project already has one, and Claude is the only agent used. A tool that needs `AGENTS.md` gets a one-line pointer |
| Factory folder is `_shared/` | `context/` | The owner's own rule: skills, context and plugins each have their own folder |
| Status is only what exists on disk | `HANDOFF.md` as well | It holds what files can't show: who we are waiting for and what is undecided |
| Every working folder has `CONTEXT.md` | Only stages and record shelves; an existing folder `README.md` counts | App source folders don't need contracts |
| Scripts are copied into `_tools/` | Run from the installed skill | One home. Copy them only where the skill can't be installed |
| Root of a multi-project folder has an entry file | It has a `README.md`, never `CLAUDE.md` or `AGENTS.md` | Claude loads those from parent folders into every project below |
