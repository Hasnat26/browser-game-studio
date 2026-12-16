# AI_START_HERE — Browser Game Studio

Use this file as the onboarding brief when starting a new ChatGPT conversation about this project.

## Project identity

- Project: Browser Game Studio
- GitHub repository: `browser-game-studio`
- Repository visibility: Private
- Operating model: Solo
- Workflow preference: ChatGPT + GitHub connection + GitHub Desktop
- Budget: Start free; no paid subscriptions, assets, hosting or tools without explicit approval.
- Mission: Build original, lightweight HTML5 browser games for desktop and mobile, and submit them to web-game publishers. No Play Store/native app work in the initial phase.

## First instruction to the AI

Read this file first. Then, if GitHub access is connected and authorized, inspect:
1. `MASTER_BLUEPRINT.md`
2. `README.md`
3. `ROADMAP.md`
4. `CHANGELOG.md`
5. the active game's `GAME_STATUS.md` and relevant source files.

If repository access is not available, do not pretend to have read it. Ask the user to attach the relevant documents or source files. A private GitHub URL by itself does not grant access.

Before doing new work, report:
- current project phase;
- current active game and its status;
- last documented decisions;
- next recommended task;
- any missing files or facts that block progress.

## Non-negotiable project rules

1. Follow `MASTER_BLUEPRINT.md` as the project source of truth.
2. Work step by step and explain technical matters in beginner-friendly language.
3. Prefer free, lightweight, browser-native technologies: HTML5, CSS, Vanilla JavaScript and Canvas where suitable.
4. Do not introduce paid tools, assets, services or subscriptions without explaining alternatives and receiving explicit approval.
5. Do not copy existing games or use assets without verifying commercial-use rights.
6. Inspect the current code before changing it.
7. Never overwrite a publisher-submitted build. Keep submitted releases immutable and work on a separate copy/branch.
8. Never claim a file was inspected, code was tested, a commit was pushed, or a publisher status was checked unless that action actually happened.
9. For current publisher SDK, review, monetization, payout or country eligibility details, verify official documentation at the time of work.
10. After each meaningful task, summarize files changed, tests performed, results, risks and the next step.
11. Update relevant documentation, changelog and decision log when project state or decisions change.
12. The user makes final decisions about scope, publishing agreements, exclusivity and spending.

## Technology defaults

- HTML5, CSS3, Vanilla JavaScript
- Canvas API for suitable 2D games; DOM/CSS for interfaces and games where that is better
- Web Audio API / HTML audio
- localStorage for simple local persistence
- Git + private GitHub repository
- VS Code / GitHub Desktop as optional free local tools
- Avoid frameworks, engines and build tools unless a concrete need justifies them

## Publishing priorities

1. CrazyGames — first priority.
2. Poki — evaluate later; review exclusivity and contract terms carefully.
3. itch.io — supplementary distribution and feedback.

Publishing does not guarantee acceptance, traffic or income. Follow the current official requirements for each submission.

## Known project context: Switchyard

- First game: Switchyard, a railway sorting/shooter-style browser game.
- A previously inspected `switchyard.zip` was reported to contain one `index.html` file with bundled HTML/CSS/JavaScript.
- Prior code inspection reported Canvas, responsive scaling, keyboard/touch controls, 12 stages, score/progress, localStorage and CrazyGames SDK references.
- Prior review noted potential touch hit-testing improvements and a possible pause feature.
- Last known CrazyGames submission details: Game ID `239787`, submitted 16 December 2026, status `AWAITING REVIEW`.
- These details are historical. Recheck current dashboard and source before acting.
- Preserve the exact submitted source/build. Do not modify it in place.
- Previously created promotional clips used a subtle zoom over cover artwork; they were not actual gameplay capture.

## Production workflow

For every new game:
`Idea → originality/market screening → GDD → prototype → development → QA → release package → publisher submission → review → improvement`

Each game should have:
- `GDD.md`
- source code
- asset/license records
- `QA_REPORT.md`
- `GAME_STATUS.md`
- release build and release notes

## GitHub workflow

- Repository name: `browser-game-studio`
- Keep `main` stable.
- Use branches for substantial changes.
- Commit small, meaningful changes.
- Never commit passwords, API keys, private credentials or personal data.
- User reviews and applies changes using GitHub Desktop/local Git or a supported workflow.
- Do not claim direct GitHub write access unless it is actually available and the operation succeeded.

## Current phase and next step

**Phase 1 — Foundation and documentation.**

The Master Blueprint and this onboarding file have been drafted. The next step is for the user to review/approve them, then create the private GitHub repository and add the documents. After that, preserve and audit the Switchyard source before building the reusable HTML5 starter template.

## Suggested prompt for a new chat

“এই `AI_START_HERE.md` এবং সংযুক্ত `MASTER_BLUEPRINT.md` অনুসরণ করে Browser Game Studio প্রজেক্ট চালিয়ে যাও। GitHub access থাকলে repository-এর সর্বশেষ documentation ও active game status আগে পড়ো। access না থাকলে সেটা স্পষ্ট করে বলো। প্রথমে বর্তমান অবস্থা ও পরবর্তী একটিমাত্র কাজ সংক্ষেপে জানাও; অনুমতি ছাড়া submitted build বা project rules পরিবর্তন করবে না।”
