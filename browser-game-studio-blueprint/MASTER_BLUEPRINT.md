# Browser Game Studio — Master Blueprint

**Version:** 1.0  
**Created:** 16 December 2026  
**Project status:** Phase 1 — Foundation and documentation  
**Repository:** `browser-game-studio`  
**Visibility:** Private  
**Operating model:** Solo  
**Preferred workflow:** ChatGPT + GitHub connection + GitHub Desktop  
**Budget principle:** Start at zero cost; pay only when a clear need and expected benefit justify it.

---

## 1. Project identity

### 1.1 Mission

Build a sustainable, repeatable solo workflow for creating original, lightweight HTML5 browser games and submitting them to curated web-game platforms. Games should launch directly in a browser on desktop and mobile without requiring users to install an app.

### 1.2 Primary objectives

1. Create original, enjoyable browser games.
2. Keep development, tools, hosting and distribution costs at zero or near-zero initially.
3. Build reusable code, documentation and production processes instead of restarting from scratch for every game.
4. Publish first through CrazyGames, then evaluate other suitable platforms such as Poki and itch.io.
5. Learn from player engagement, technical feedback and platform review outcomes.
6. Build a portfolio of games and explore advertising or other platform-approved revenue opportunities.

### 1.3 Non-goals

- No Play Store or native mobile app development in the initial phase.
- No paid ads, paid assets, paid hosting or subscriptions unless explicitly approved after evaluating the need.
- No copying or lightly reskinning existing games.
- No promise or assumption of guaranteed publisher acceptance, traffic or revenue.
- No premature adoption of heavy engines or complex backend services.

### 1.4 Definition of success

A project milestone is successful when its deliverables are documented, reproducible and tested to the level claimed. A game is not considered complete merely because it runs once on the developer's computer.

---

## 2. Current project baseline

### 2.1 First game: Switchyard

- Working title: **Switchyard** (railway sorting/shooter-style game).
- Source package previously inspected: `switchyard.zip`.
- Package was reported to contain a single `index.html` file (approximately 14.3 KB at the time of inspection); the game appears to bundle HTML, CSS and JavaScript in that file.
- Prior code inspection reported Canvas rendering, responsive scaling, keyboard/touch input, 12 stages, scoring/progress, localStorage persistence and CrazyGames SDK references.
- Prior inspection also identified potential improvement areas such as touch hit accuracy and the absence of a pause control.
- The game was previously submitted to CrazyGames. Last known status in conversation: **AWAITING REVIEW**, Game ID **239787**, submitted **16 December 2026**.

**Important:** These are historical project notes, not a live status check. Verify the current CrazyGames dashboard and the current source before making decisions. Do not modify or overwrite the submitted build. Preserve an exact copy of the submitted ZIP/HTML and its submission metadata when available.

### 2.2 Current limitations of known information

- The full source code is not embedded in this document.
- Current publisher review status has not been rechecked.
- SDK integration has not been independently validated in a live publisher environment.
- No verified revenue or analytics data is available.
- The earlier promotional videos were generated from cover artwork using a subtle zoom effect; they should not be described as actual gameplay footage.

---

## 3. Technology strategy

### 3.1 Default stack

| Area | Default choice | Notes |
|---|---|---|
| Markup | HTML5 | Browser-native |
| Styling | CSS3 | Responsive UI |
| Programming | Vanilla JavaScript (modern ES modules where suitable) | Keep dependencies low |
| 2D graphics | Canvas API | Use DOM/CSS where better suited |
| Audio | Web Audio API / HTMLAudioElement | Respect browser audio gesture rules |
| Local persistence | localStorage | Do not store sensitive data |
| Version control | Git | Commit small, meaningful changes |
| Remote repository | GitHub private repository | `browser-game-studio` |
| Local editor | VS Code or another free editor | Optional |
| Local testing | Chrome/Edge + mobile browser/device | Include real-device checks |
| Packaging | ZIP | Follow each publisher's current requirements |

### 3.2 Engine policy

Start with Vanilla JavaScript and browser APIs. Do not introduce a game engine, bundler, framework or dependency unless a concrete project need justifies it. Choose technology per game: Canvas is not mandatory for every puzzle or board game.

### 3.3 Free-first tool policy

Preferred starting tools:
- GitHub Free private repository, subject to current plan limits.
- GitHub Desktop and VS Code, free to use.
- Browser developer tools.
- Native browser APIs.
- Free/open-source assets with licenses that permit the intended commercial use.

Before using any third-party asset, record its source, creator, license, attribution requirement and proof of permission. “Free download” does not automatically mean commercially reusable.

### 3.4 Cost approval rule

Do not purchase a tool, asset, domain, hosting plan or subscription without:
1. explaining the problem it solves;
2. identifying a free alternative;
3. stating the cost and recurring commitment;
4. receiving explicit user approval.

---

## 4. Game design and originality standards

Every game must have a documented design before full production.

### 4.1 Idea screening

Evaluate:
- Is the core loop understandable quickly?
- Does the game offer a meaningful twist or original combination?
- Is it suitable for short browser sessions?
- Does it work on both touch and keyboard/mouse where relevant?
- Can it be built and maintained within the solo/free-first constraint?
- Is there enough depth for replayability?
- Does it avoid infringing another game's protected name, art, code, characters or distinctive presentation?

Do not assume a genre or mechanic is automatically original. Research comparable games and document the differentiator.

### 4.2 Game Design Document (GDD)

Each game should have a `GDD.md` containing:
1. Working title and one-line pitch
2. Target audience and platforms
3. Core gameplay loop
4. Controls
5. Rules, objectives and failure/win conditions
6. Progression, levels and difficulty curve
7. Scoring and replayability
8. UI/UX flow
9. Art and audio direction
10. Accessibility and usability considerations
11. Monetization plan, if appropriate
12. Risks, comparable titles and originality notes
13. Acceptance criteria

### 4.3 Scope control

Build the smallest complete playable version first. Add polish and extra content only after the core loop is fun and stable.

---

## 5. Reusable HTML5 game architecture

The starter template is a future deliverable, not yet completed.

### 5.1 Suggested structure

```text
html5-starter/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── config.js
│   ├── game.js
│   ├── input.js
│   ├── ui.js
│   ├── storage.js
│   ├── audio.js
│   └── platform/
│       └── crazygames.js
└── assets/
    ├── images/
    ├── audio/
    └── fonts/
```

This is a starting convention. A tiny game may remain a single HTML file if that is simpler, but maintainability and publisher packaging must be considered.

### 5.2 Reusable capabilities

Consider implementing:
- responsive viewport and canvas scaling;
- safe-area-aware mobile layout;
- main menu, instructions and game-over flow;
- pause/resume/restart where appropriate;
- sound on/off and audio lifecycle;
- keyboard, mouse and touch input;
- input hit-testing and accidental-touch prevention;
- score and best-score storage;
- settings persistence;
- visibility-change handling and pause when tab is hidden;
- clear loading and error states;
- optional platform SDK adapter;
- analytics hooks that respect platform rules and privacy requirements.

Not every game needs every feature. The GDD determines the required subset.

### 5.3 Architecture principles

- Separate shared framework code from game-specific mechanics.
- Avoid unnecessary dependencies and large assets.
- Use clear names and small functions.
- Keep configuration separate from gameplay rules.
- Avoid global mutable state where practical.
- Handle resize, orientation and tab visibility.
- Do not block gameplay on optional analytics or ad services.
- Provide a playable fallback if a platform SDK is unavailable during local development.
- Keep platform-specific calls behind an adapter instead of scattering SDK calls throughout game logic.

---

## 6. Quality assurance and release gates

A game must pass the relevant checks before submission.

### 6.1 Functional checks

- Game loads without console errors.
- Main menu and game start work.
- Core loop, win/loss states and restart work.
- Score and progression behave correctly.
- Save/load behaviour is correct.
- Pause/resume and tab switching do not corrupt state.
- Ads, if used, do not break game state or audio.
- No dead buttons, stuck states or impossible levels.

### 6.2 Device and input checks

- Desktop Chrome/Edge.
- Mobile Android browser on a real device when possible.
- Touch targets are large enough and accurately hit-tested.
- Keyboard/mouse controls work where intended.
- Portrait/landscape behaviour is deliberate.
- UI is not obscured by browser controls or device safe areas.

### 6.3 Performance checks

- Initial download is reasonably small.
- No avoidable memory leaks or runaway timers.
- Animation uses an appropriate frame loop.
- Images/audio are compressed and loaded sensibly.
- Game remains responsive on modest mobile hardware.
- No unnecessary network requests.

### 6.4 Release gate

Do not mark a game `READY_TO_SUBMIT` until:
- all critical bugs are resolved;
- required tests are recorded;
- assets and licenses are checked;
- publisher requirements are rechecked;
- release ZIP is built and tested from a clean extraction;
- version number and release notes are recorded.

Use statuses:
`IDEA → DESIGN → PROTOTYPE → DEVELOPMENT → QA → READY_TO_SUBMIT → SUBMITTED → REVIEW → LIVE`
Additional terminal statuses: `REJECTED`, `ON_HOLD`, `ARCHIVED`.

---

## 7. Publisher strategy

### 7.1 Priority order

1. **CrazyGames** — first priority and current Switchyard submission.
2. **Poki** — evaluate after a polished, original game is ready.
3. **itch.io** — supplementary distribution, feedback and community presence.

### 7.2 Publisher rules

Publisher rules, SDK APIs, review criteria, ad policies, payout thresholds, eligible countries and payment methods can change. Verify current official documentation immediately before implementation and submission. Record:
- official documentation URL;
- date checked;
- relevant requirement;
- implementation impact;
- confirmation/test evidence.

Never rely on an old chat answer as the definitive current publisher specification.

### 7.3 Exclusivity and rights

Read every agreement before accepting it. Pay special attention to:
- exclusivity and duration;
- territories and platforms covered;
- revenue split and attribution;
- ownership and licensing;
- termination and removal rights;
- payment threshold, timing, fees and tax documentation;
- analytics and data rights.

Do not accept exclusivity or transfer rights without explicit user review and approval.

---

## 8. Monetization and business expectations

- Revenue is not guaranteed by publishing.
- Platform acceptance, traffic, engagement, ad eligibility and policy compliance affect outcomes.
- Do not invent revenue projections or treat platform marketing figures as expected traffic for an individual game.
- Use only publisher-approved monetization integrations.
- Do not add third-party ads or tracking that conflict with publisher policies.
- Ads must not make the game unusable or mislead players.
- Record actual revenue and payout data only when supported by dashboard statements.
- Track gross revenue, platform share, fees, taxes and net payout separately when data is available.

The first milestone is a quality game and valid publishing pipeline, not a revenue target.

---

## 9. GitHub repository governance

### 9.1 Repository

- Name: `browser-game-studio`
- Visibility: Private
- Owner: user-controlled GitHub account
- Initial operating model: one person (solo)
- Workflow: ChatGPT + GitHub connection + GitHub Desktop/local Git

### 9.2 Proposed repository layout

```text
browser-game-studio/
├── README.md
├── MASTER_BLUEPRINT.md
├── AI_START_HERE.md
├── CHANGELOG.md
├── ROADMAP.md
├── docs/
│   ├── DEVELOPMENT_STANDARDS.md
│   ├── GAME_DESIGN_PROCESS.md
│   ├── QA_CHECKLIST.md
│   ├── PUBLISHING_GUIDE.md
│   ├── MONETIZATION_GUIDE.md
│   ├── GITHUB_WORKFLOW.md
│   └── DECISION_LOG.md
├── templates/
│   └── html5-starter/
├── games/
│   └── switchyard/
│       ├── source/
│       ├── release/
│       └── GAME_STATUS.md
├── assets/
│   ├── shared/
│   └── branding/
└── research/
    ├── publisher-comparison.md
    └── game-ideas.md
```

### 9.3 Git workflow

- Keep `main` stable.
- Use short-lived branches for significant changes, e.g. `feature/pause-menu`.
- Commit small, understandable changes.
- Use commit messages such as `feat: add pause menu` or `fix: improve touch hit testing`.
- Test before merging to `main`.
- Tag submitted builds, e.g. `switchyard-v1.0-submitted`.
- Never commit API keys, passwords, personal data, signing secrets or private credentials.
- Add a `.gitignore` before the first commit.
- Keep release ZIPs only when useful; avoid unnecessary large binary files.

### 9.4 Source and release preservation

For every submission, preserve:
- exact source snapshot;
- exact ZIP/build uploaded;
- version identifier;
- submission date and game ID;
- screenshots/cover/video assets;
- review feedback;
- changes made after feedback.

Never overwrite a submitted release. New work should happen in a separate working copy or branch.

### 9.5 AI-assisted GitHub workflow

ChatGPT may inspect repository content only when the GitHub connection and repository permissions are actually available in the active ChatGPT experience. A repository name or private URL alone does not grant access.

Default workflow:
1. User connects GitHub and authorizes only the required repository.
2. AI checks the README and `AI_START_HERE.md`.
3. AI identifies the relevant files and summarizes the current state.
4. AI proposes a plan before substantial changes.
5. User reviews code changes and applies them through GitHub Desktop/local Git or a supported coding workflow.
6. Tests are run and results recorded.
7. Documentation and changelog are updated.
8. User commits/pushes the approved changes.

Do not claim to have read, edited, committed or pushed repository files unless the relevant action actually succeeded.

---

## 10. Documentation and continuity system

The repository is the source of truth. Chat history is not the only record.

### 10.1 Core documents

- `MASTER_BLUEPRINT.md`: this document; project-wide rules and strategy.
- `AI_START_HERE.md`: short onboarding instruction for a new AI chat.
- `README.md`: repository overview and navigation.
- `ROADMAP.md`: phases, tasks and milestones.
- `CHANGELOG.md`: meaningful completed changes.
- `DECISION_LOG.md`: important decisions and reasons.
- `GAME_STATUS.md`: current status of each game.
- `GDD.md`: game-specific design.
- `QA_REPORT.md`: tests performed and outcomes.
- `RELEASE_NOTES.md`: submitted build details.

### 10.2 Update discipline

When a decision changes, update the relevant document in the same work session. Do not silently change project rules. Add a dated entry to `DECISION_LOG.md` for important changes.

### 10.3 New-chat handoff

At the start of a new chat:
1. Attach `AI_START_HERE.md` or paste its content.
2. If available, connect the GitHub repository.
3. Ask the AI to inspect the repository's current `MASTER_BLUEPRINT.md`, `ROADMAP.md`, `CHANGELOG.md` and the active game's status file.
4. Ask for a concise current-state summary and next recommended task.
5. If GitHub access is unavailable, provide the relevant files as attachments. Do not assume the AI can access a private repository link.

---

## 11. Roadmap and phase gates

### Phase 1 — Foundation and documentation
Deliverables:
- Master Blueprint
- AI_START_HERE
- README
- initial roadmap and decision log
- GitHub repository structure plan

Exit criteria: documents are reviewed and approved.

### Phase 2 — Private GitHub setup
Deliverables:
- private repository created;
- core documents committed;
- `.gitignore` and folder structure;
- GitHub access connection tested if supported.

Exit criteria: user can access repository and a clean clone contains the documents.

### Phase 3 — Switchyard preservation and audit
Deliverables:
- original submitted build preserved;
- source snapshot documented;
- code and SDK audit;
- issue list and safe improvement plan.

Exit criteria: submitted release is backed up and changes are isolated.

### Phase 4 — Reusable starter template
Deliverables:
- minimal reusable HTML5 template;
- local run instructions;
- input, UI, storage and platform adapter modules as appropriate;
- smoke-test checklist.

Exit criteria: a small sample game can be created from the template and tested.

### Phase 5 — First new game
Deliverables:
- idea screening;
- GDD;
- prototype;
- finished game;
- QA report;
- release package.

Exit criteria: meets release gate.

### Phase 6 — Publishing and learning
Deliverables:
- submission;
- review feedback log;
- revisions;
- analytics/revenue tracking where available.

Exit criteria: documented outcome and next improvement decision.

---

## 12. Working rules for ChatGPT and any AI assistant

1. Follow this blueprint unless the user explicitly approves a change.
2. Explain technical concepts simply; the user is learning game development.
3. Work step by step and avoid overwhelming the user with unrelated tasks.
4. Ask one focused question when a critical decision is missing.
5. Do not invent files, code contents, repository state, test results, publisher status or revenue.
6. Inspect relevant source before suggesting code changes.
7. Preserve original submitted builds.
8. Prefer free and lightweight solutions.
9. Explain costs and obtain approval before paid commitments.
10. Check current official publisher documentation for time-sensitive requirements.
11. Cite sources when using current external information.
12. Keep game ideas original and check licenses for assets.
13. For every code change, state files changed, reason, tests run and remaining risks.
14. Do not call a task complete until its deliverables are actually produced and verified.
15. Update project documentation when decisions or project state change.

---

## 13. Immediate next actions

1. Review and approve this Phase 1 blueprint.
2. Create the private GitHub repository `browser-game-studio` under the user's own account.
3. Add the core documents and proposed folders.
4. Connect GitHub to ChatGPT if the user's account supports the integration; grant least-privilege access.
5. Preserve Switchyard's submitted source and release as immutable baseline.
6. Begin Phase 3 audit only after the repository and source snapshot are in place.

**Current status:** Phase 1 documents drafted. No GitHub repository has been created by this document-generation step. No code has been modified.
