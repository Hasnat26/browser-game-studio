# Switchyard Development Fix Report

**Review date:** 2026-12-17
**Branch:** `fix/switchyard-audit-regression`
**Scope:** Game code changes are limited to `games/switchyard/development/`; related tests and project documentation were updated. The submitted archive was not modified.

## Previous audit and known fixes

`SWITCHYARD_TECHNICAL_AUDIT.md` is not present in the repository or available commit history. `games/switchyard/GAME_STATUS.md` marked the audit as pending, so prior audit findings cannot be independently verified.

Recent history and the current development source show these earlier fixes already present; they were retained rather than reimplemented:

- Commit `741ba22` added a 40-pixel switch hit radius, stage-specific digit-key mapping, saved-progress validation, and deferred/deduplicated CrazyGames gameplay lifecycle events.
- Commit `782e93e` corrected the Retry hit area and added canvas scaling coverage.
- The save loader already rejects malformed values and the development version remains separate from the original release archive.

The existing regression file did not invoke its `main()` test runner. As a result, running it previously exited successfully without executing its assertions. The runner is now invoked, and coverage has been extended for the verified gaps below.

## Current bug status and root causes

| Issue | Status | Root cause / resolution |
|---|---|---|
| Retry ignored immediately after Game Over | Fixed | The failure screen drew an enabled button immediately but rejected input until `mt > 0.5`. Removed the hidden delay so the Retry button responds as soon as it is visible. |
| Rewarded-ad offer missing for unusable SDK ad objects | Fixed | Availability checked only whether `SDK.ad` was truthy. It now also requires a callable `requestAd`, safely handles SDK access errors, and hides the offer when unavailable. |
| Reward callbacks could be repeated or raced against a retry | Fixed | Added a single pending-ad lock and one-shot completion handling. Input is blocked while an ad is pending; a reward is applied only to the same still-failed run after `adFinished`. |
| Rewarded-ad failure/cancellation could affect lives | Fixed in mocked tests | `adError` and synchronous request exceptions clear the pending state and never grant lives. Duplicate completion callbacks are ignored. The SDK callback API used here provides `adError`; publisher-preview cancellation behavior still needs confirmation. |
| Reward quantity | Fixed and covered | A successful rewarded completion adds exactly two lives to the failed run. No reward is granted on error/unavailability. |
| Retry and ad choices have inconsistent styling | Fixed | The optional ad and retry buttons now share dimensions, font, and colors, consistent with CrazyGames' rewarded-ad UX guidance. |
| Blank-space taps near switches | Already fixed; regression added | The existing 40-pixel hit radius remains. A high-DPI touch test confirms nearby blank space is ignored while an in-radius touch toggles the switch. |
| Keyboard, saved progress, stage progression, final stage | Existing behavior retained and covered | Tests cover digit-key mapping, malformed/valid progress, persisted unlocks, progression after a midgame-ad error, and completion of stage 12. |
| CrazyGames initialization and standalone behavior | Partially verified | Existing init handling remains safe when the SDK is absent or initialization rejects. Mocked cases cover ad availability and callbacks. The live SDK could not load in this environment, so publisher-preview behavior is not verified. |

## Files changed

- `games/switchyard/development/index.html` — immediate Retry response; robust ad capability detection, pending/one-shot callback handling, stale-run protection, exactly two reward lives, and matching Retry/rewarded button styling.
- `tests/switchyard-regression.test.js` — enabled the previously uncalled test runner and added mocked ad outcomes, immediate desktop/mobile retry, high-DPI touch hit testing, progression, persisted unlock, and final-stage coverage.
- `SWITCHYARD_FIX_REPORT.md` — this report and manual QA checklist.
- `games/switchyard/GAME_STATUS.md` and `CHANGELOG.md` — audit status and change record.

`games/switchyard/release/switchyard-original-submission.zip` was not edited. Its SHA-256 before and after the development changes is `572ab7796583c608ff89bf56b9e5fd098cecbd62318cf2cdd226546a944bb6fc`.

## Test results

### Automated regression tests

`node tests/switchyard-regression.test.js` — **passed, 14/14 scenarios**. The suite uses a Node VM and mocked SDK callbacks. It covers:

- malformed and valid saves; storage after progression;
- blank-space and valid-radius pointer input; digit-key controls;
- SDK init pending/success/failure and gameplay event deduplication;
- immediate Retry with desktop scaling and mobile high-DPI coordinates, with and without the SDK;
- hidden ad offer when the SDK/ad API is unavailable or malformed;
- successful rewarded ad, exact two-life award, duplicate callbacks, and blocked duplicate actions while pending;
- `adError` (also used to represent mocked cancellation) and thrown request failure without a reward;
- midgame-ad error progression and stage-12 completion.

`git diff --check` — **passed**.

### Browser smoke tests

The game was served locally and opened in Chromium using the browser test tool:

- Desktop viewport: synthetic mouse input retried stage 2 immediately after entering Game Over — **passed**.
- Mobile-sized viewport (`390×844`, device pixel ratio forced to 3): synthetic touch input ignored nearby blank space, toggled a switch inside its hit radius, and retried immediately — **passed**.
- Chromium keyboard smoke test: `Digit1` and `Digit2` toggled the two active switches on stage 4 — **passed**.
- Standalone operation: the page and gameplay ran without an initialized SDK — **passed** for the exercised interactions.
- Console: no game JavaScript exception was observed. Resource-load errors were reported for the unavailable external CrazyGames SDK script (`ERR_NAME_NOT_RESOLVED`) and the local test server's missing `/favicon.ico` (404). The SDK load failure prevented real ad testing.

These are local browser and mocked-SDK checks, not physical-device or CrazyGames publisher-preview results.

## Remaining risks and limitations

- CrazyGames publisher preview and live rewarded-ad playback were not accessible; real init, ad fill, callback ordering, cancellation, audio muting, and gameplay lifecycle still require publisher-preview validation.
- Touch was simulated with pointer events at a mobile-sized viewport and high device-pixel ratio; no physical phone/tablet or browser matrix was available.
- The regression tests exercise the game script in a VM. They do not prove publisher acceptance, real ad availability, or all browser storage policies.
- No gameplay mechanics, level layout, difficulty, assets, sounds, or submitted release files were changed.

## Manual testing instructions

### Desktop

1. Open `games/switchyard/development/index.html` in a current desktop browser. Start with the mouse, then use `1`–`3` to switch tracks and `Space`/`Enter` for the existing keyboard action.
2. Tap a switch and then nearby empty space; only taps within the switch hit radius should change its route.
3. Lose all lives and click **Tap to retry** immediately, including within the first half-second. Confirm the same stage restarts with three lives.
4. Complete a stage and continue. Test stage 3's midgame-ad path both with an available ad and with an ad error.
5. In CrazyGames preview, test the rewarded offer: successful completion must resume the same failed run with exactly two lives; ad error/cancellation must leave the Game Over screen and grant none. Try double-clicking while the request is pending.
6. Reload after unlocking a stage and confirm progress is retained. Complete stage 12 and confirm the completion screen returns to the title without losing the unlock.

### Mobile

1. Open the development build on a real phone/tablet in portrait and landscape, then repeat in CrazyGames publisher preview.
2. Tap each visible switch and nearby blank space. Confirm blank taps do not activate a switch and the visible switch hit area is reliable.
3. Lose all lives and tap Retry immediately. Confirm the same stage starts with three lives.
4. Repeat rewarded-ad success, error, and cancellation checks. Confirm no duplicate ad request/reward is possible while an ad is pending.
5. Rotate the device and check layout, controls, sound recovery, and progress persistence.

## CrazyGames publisher-preview checklist

- Confirm the current CrazyGames SDK initializes without errors and standalone mode remains playable if the SDK is unavailable.
- Confirm rewarded-ad availability is represented accurately; check both a filled request and an `adError`/unfilled request.
- Confirm `adStarted` mutes gameplay audio and the game remains input-locked until `adFinished` or `adError`.
- Confirm only `adFinished` grants exactly two lives, once, to the same failed run; `adError`/cancellation grants none.
- Confirm the retry alternative remains available and visually consistent with the rewarded button.
- Confirm `gameplayStart`/`gameplayStop` are not duplicated or left in a stale state after ad callbacks, retries, or stage changes.
- Review publisher-preview console output and repeat the flow on desktop and a real mobile device before considering the build stable for submission.

SDK references: [CrazyGames Video Ads documentation](https://docs.crazygames.com/sdk/video-ads/) and [CrazyGames Ads requirements](https://docs.crazygames.com/requirements/ads/). The documentation distinguishes `adFinished` (reward point) from `adError` (no reward) and calls for a visually consistent alternative to watching an ad; this environment could not fetch the SDK script itself.
