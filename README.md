<div align="center">

![Browser Game Studio — neon arcade promotional banner](docs/assets/neon-arcade-banner.svg)

# 🎮 BROWSER GAME STUDIO

### PLAY · EXPLORE · MASTER

**Small games. Big arcade energy.**

A growing collection of lightweight, browser-native HTML5 games — built for quick sessions, sharp reflexes, and desktop-to-mobile play.

[![Explore Switchyard](https://img.shields.io/badge/🎮_EXPLORE-SWITCHYARD-00D9FF?style=for-the-badge&labelColor=111827)](games/switchyard/development/index.html)
[![See the roadmap](https://img.shields.io/badge/🚀_DISCOVER-THE_ROADMAP-A855F7?style=for-the-badge&labelColor=111827)](ROADMAP.md)
[![Support the studio](https://img.shields.io/badge/⭐_ENJOY_IT%3F-STAR_THIS_REPO-FFB020?style=for-the-badge&labelColor=111827)](https://github.com/Hasnat26/browser-game-studio)

**HTML5** · **Vanilla JavaScript** · **Canvas** · **Desktop + Mobile** · **No game-engine dependency**

</div>

---

## ⚡ FEATURED GAME — SWITCHYARD

> **One network. Split-second decisions. Can you master every route?**

Guide traffic through a branching railway network, switch routes at the right moment, and progress through **12 stages**. Switchyard is our first playable game under active development.

**Real in-game screenshots — captured from the Switchyard development build:**

![Switchyard title screen and gameplay gallery](docs/assets/media/switchyard-gallery.webp)

| Stage 1 | Stage 4 |
| :---: | :---: |
| ![Real Switchyard Stage 1 screenshot](docs/assets/media/switchyard-stage-1.webp) | ![Real Switchyard Stage 4 screenshot](docs/assets/media/switchyard-stage-4.webp) |

*The neon header is promotional artwork; the screenshots above show actual game visuals.*

| 🎯 The challenge | 🕹️ How to play | 📱 Where to play |
| --- | --- | --- |
| Route items through the network and clear stages. | Tap switches or use keyboard controls. | Desktop and mobile browsers. |

**Explore the build:** [Game status](games/switchyard/GAME_STATUS.md) · [Development source](games/switchyard/development/index.html) · [Regression tests](tests/switchyard-regression.test.js)

> **Play-test note:** This repository currently links to the development source, **not a hosted Play Now demo**. Run it locally using the steps below. Mobile browser QA and publisher validation remain part of the release process.

## 🏁 START PLAYING LOCALLY

No npm install, bundler, or paid service required.

```bash
git clone https://github.com/Hasnat26/browser-game-studio.git
cd browser-game-studio
python -m http.server 8000
```

Open **http://localhost:8000/games/switchyard/development/index.html** in your browser.

**On a phone:** Connect your phone and computer to the same Wi-Fi, run the server with `python -m http.server 8000 --bind 0.0.0.0`, then open `http://YOUR-LAPTOP-IP:8000/games/switchyard/development/index.html`. Allow access on private networks only. Browser-specific input and SDK behavior may vary.

## 🌌 THE STUDIO

| 🎮 Games | 🧪 Testing | 🛠️ Building |
| --- | --- | --- |
| Short-session browser experiences, starting with Switchyard. | Regression tests plus hands-on desktop/mobile checks. | HTML5, CSS, JavaScript, Canvas, Web Audio and local storage. |

**What's next?** Refine Switchyard's mobile experience, complete stage-by-stage QA, and prepare a publisher-ready build. See the [studio roadmap](ROADMAP.md) for plans and milestones; future games are not announced releases.

## 🧬 BEHIND THE ARCADE

![Browser game architecture](docs/assets/architecture.svg)

- **Runtime:** HTML5 + JavaScript + Canvas
- **Audio and progress:** Web Audio + local storage
- **Quality checks:** Node.js regression suite
- **Publisher integration:** CrazyGames SDK when supported in the publisher environment

Run the existing test suite:

```bash
node tests/switchyard-regression.test.js
```

**Explore the workshop:** [Getting started](AI_START_HERE.md) · [Blueprint](MASTER_BLUEPRINT.md) · [Changelog](CHANGELOG.md) · [Decisions](docs/DECISION_LOG.md) · [Contributor/agent rules](AGENTS.md)

## 🛡️ BUILD WITH CARE

Submitted builds are preserved separately. New gameplay changes belong in the development copy and must be tested before preparing another release. This README redesign changes presentation only — **no game logic, original source, or release build**.

---

<div align="center">

### 💜 KEEP THE ARCADE GROWING

If you enjoy the idea, the gameplay, or the open development process, **give this repository a ⭐ Star**. It helps other curious players and builders discover the studio.

[⭐ Star Browser Game Studio](https://github.com/Hasnat26/browser-game-studio) · [🎮 Explore Switchyard](games/switchyard/development/index.html) · [🗺️ View Roadmap](ROADMAP.md)

**Made for the browser. Built to keep getting better.**

</div>
