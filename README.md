# Browser Game Studio

![Browser Game Studio — obsidian and crimson studio identity](docs/assets/studio-header.svg)

**Original HTML5 browser games · Solo development · Free-first tools**

Browser Game Studio is a private workspace for designing, testing and preserving lightweight browser games for desktop and mobile.

## Technology stack

![HTML5](docs/assets/tech/html5.svg) ![CSS3](docs/assets/tech/css3.svg) ![JavaScript](docs/assets/tech/javascript.svg) ![Canvas](docs/assets/tech/canvas.svg) ![Node.js](docs/assets/tech/nodejs.svg) ![Python](docs/assets/tech/python.svg)

HTML, CSS and JavaScript run the game in the browser. Canvas renders the scene. Node.js runs the regression harness. Python is an optional local HTTP server for testing.

## System architecture

![Browser runtime and test architecture](docs/assets/architecture.svg)

The Switchyard development build bundles markup, styles and game logic in one HTML file. Browser APIs provide rendering, audio and local storage. CrazyGames SDK integration is available in the publisher environment. The Node.js test harness runs separately.

## Switchyard media

Actual Canvas renders from the development build, captured with a local off-screen renderer.

| Title screen | Stage 1 | Stage 4 |
| --- | --- | --- |
| ![Switchyard title](docs/assets/media/switchyard-title.webp) | ![Switchyard stage 1](docs/assets/media/switchyard-stage-1.webp) | ![Switchyard stage 4](docs/assets/media/switchyard-stage-4.webp) |

## Studio overview

| Area | Current focus |
| --- | --- |
| Active game | [Switchyard](games/switchyard/GAME_STATUS.md) |
| Development | Separate working copy and regression tests |
| Publisher | CrazyGames review declined the original submission; a revised build needs quality review |
| Distribution options | Poki and itch.io remain under consideration |
| Budget | Free-first, with owner approval for paid services |

## Project navigation

| Document | Purpose |
| --- | --- |
| [AI_START_HERE.md](AI_START_HERE.md) | Assistant onboarding and project rules |
| [MASTER_BLUEPRINT.md](MASTER_BLUEPRINT.md) | Strategy and production standards |
| [ROADMAP.md](ROADMAP.md) | Milestones and next actions |
| [CHANGELOG.md](CHANGELOG.md) | Recorded project changes |
| [Decision log](docs/DECISION_LOG.md) | Decisions and rationale |
| [AGENTS.md](AGENTS.md) | Development instructions |

## Production workflow

Idea → Design → Prototype → Development → QA → Release package → Publisher review

## Studio principles

- Use HTML5, CSS and vanilla JavaScript, with Canvas where appropriate.
- Preserve every submitted release and develop changes in a separate working copy.
- Verify asset rights and publisher requirements before release.
- Test desktop and mobile behavior and record the evidence.
- Treat publisher acceptance and revenue as uncertain.

## Switchyard release readiness

The latest development changes include retry and input fixes. The last recorded regression report passed 8 of 8 scenarios. Real-device verification and a broader quality review remain open before another submission.

## Visual identity

The studio uses an original obsidian, gunmetal and crimson palette inspired by the ULTRON design direction. The header is a local SVG and needs no external fonts or services.
