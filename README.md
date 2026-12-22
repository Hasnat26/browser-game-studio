![Browser Game Studio](docs/assets/studio-header.svg)

Browser Game Studio is a workspace for developing and testing lightweight HTML5 games for desktop and mobile.

## Featured game

### Switchyard

Route items through a branching railway network. The development build includes touch and keyboard input, local progress and 12 stages.

![Switchyard title screen and two stages](docs/assets/media/switchyard-gallery.webp)

[Game status](games/switchyard/GAME_STATUS.md) · [Development build](games/switchyard/development/index.html) · [Regression tests](tests/switchyard-regression.test.js)

## Architecture

![Browser runtime and regression test architecture](docs/assets/architecture.svg)

The game runs in the browser. JavaScript manages state and input, Canvas renders the scene, Web Audio provides sound, and local storage retains progress. The CrazyGames SDK is used when available in the publisher environment.

## Technology

| Technology | Role |
| --- | --- |
| HTML5 and CSS | Page structure and responsive presentation |
| JavaScript and Canvas | Game logic and rendering |
| Web Audio and local storage | Sound and local progress |
| Node.js | Regression testing |
| Python | Optional local HTTP server |

## Run locally

From the repository root, start a local server and open the development build in a browser.

```sh
python -m http.server 8000
```

Open `http://localhost:8000/games/switchyard/development/index.html`.

Run the regression suite with Node.js.

```sh
node tests/switchyard-regression.test.js
```

## Project documentation

- [Getting started and project rules](AI_START_HERE.md)
- [Master blueprint](MASTER_BLUEPRINT.md)
- [Roadmap](ROADMAP.md)
- [Changelog](CHANGELOG.md)
- [Decision log](docs/DECISION_LOG.md)
- [Development instructions](AGENTS.md)

## Release practice

Submitted builds are preserved in their original form. Development changes are made in a separate working copy and tested before a new release package is prepared.
