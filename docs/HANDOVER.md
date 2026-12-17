# Website handover

## 2026-12-17 · Sweeper yard remains paved

**Symptom / baseline.** Owner screenshot shows Sweeper among crops. Clean master at 03f4d26efa7236cae60d8e3197d1c4eec4fd8c7b. Reproduced at about 98% of the Arms chapter: Sweeper remains selected, but `pavingAmount` fades to zero from progress .96 to 1, restoring the field shader and crop geometry.

**Decision before fix.** Keep the yard fully paved from the end of its entry fade through the rest of the Arms chapter. The next comparison section is opaque red, so it does not need the old field to reappear beneath Sweeper. Change only the paving phase expression in `main.js`, rebuild `site.js`, and inspect the late Sweeper pose, reverse scroll, comparison handoff and phone fit. Baseline commit 03f4d26 is the recovery point; revert this focused commit if rejected after preserving later work.

**Done / verification.** Removed the .96–1 exit fade from `pavingAmount`; `uFloor` and yard markings now stay fully on while Sweeper is selected to the chapter end. Rebuilt the browser bundle; `node --check site.js` succeeded and all 5 timeline tests passed. Browser screenshots reproduced crops at roughly 98% progress before the fix and showed paving at the same late position afterward. Scrolling into the red comparison and back preserved the paved yard; a 390 × 844 view also showed Sweeper on paving. The final browser log had no warnings or errors. Review the one-line phase change and generated bundle. No dependency, network destination, credential or stored-data behavior changed. Physical trackpad feel remains an owner check. The owner previously authorized pushes to this repository; push verification follows this record.

## 2026-12-17 · Robotic arms screenshot framing

**Goal / baseline.** Owner supplied a close-up robotic arms screenshot. Clean master at 922d9bf87bae73c87a37701186fcfa4a657d31a2. At a 1900 × 840 preview, the local robot occupies roughly x740–1190 and the vines stop near x1250; the reference robot occupies roughly x680–1370 and vines continue to the right edge. The reference also has darker greenhouse arches and denser foliage.

**Decision before edit.** Tighten only the robotic arms camera, shift and widen the procedural tomato trellis, and darken the arches. Keep the other four tool cameras, clock, scene order, captions and native scroll. Added foliage uses instancing so mesh count stays bounded; inspect desktop, mobile, neighboring tool transitions and browser warnings after rebuild. If the larger shot clips on phone or adds noticeable lag, reduce its camera scale or instance count. Previous commit 922d9bf is the recovery point; no rollback will run without direction.

**Done / verification.** The robotic arms camera now brings the robot into the same approximate wide-shot bounds as the screenshot. The trellis is longer, angled across the view, and contains 1,200 instanced leaves and 280 instanced tomatoes; dark arches replace the bright white ones. A narrower-phone camera scale keeps the robot in frame. Rebuilt with the pinned esbuild command below; `node --check site.js` and all 5 timeline tests passed. Browser inspection at 1900 × 840 and 390 × 844 checked the settled arm pose and text fit; the phone arms-to-hauler transition reached the unchanged paved yard. No browser warnings/errors appeared in the final walkthrough. The screenshot is the visual reference, not the source geometry, so the match is approximate. Actual trackpad frame delivery and physical-phone feel remain for the owner to check. Review `tool-scenes.js` and the `main.js` camera values, then the generated bundle. A targeted secret-pattern scan and source/document whitespace check found no issues. The earlier request authorized pushes to this repository; push verification follows this record.

## 2026-12-17 · Land chapter copy

**Goal / baseline.** Owner supplied a screenshot and asked to replace “Farmland stopped growing.” Clean master at 6930eacda175831f528ccd31ec08785b98454178. The land chapter already has the 1961 / 0.34 figures and World Bank / FAO source line shown in the screenshot.

**Decision before edit.** Replace the land heading and explanatory paragraph with the screenshot's exact wording. Keep the existing figure animation and citation. Widen only this caption's desktop text area so the two headline lines fit; retain responsive layout rules. The change affects static copy and presentation, with no new dependency or data flow. Verify desktop and phone text fit, unchanged counters, syntax/tests and changed-file scope. Revert this small copy/style commit if rejected.

**Done / verification.** `index.html` now reads “India grew. The land did not.” and “For each of us, there is a third of the farmland there was in 1961.” `pehelwan.css` widens this caption on desktop; the phone override still limits it to the viewport. Browser screenshots at desktop and 390 × 844 showed both lines, the animated year/hectare figures, paragraph and source without clipping. `node --check site.js` succeeded; all 5 timeline tests passed. `git diff --check` found no whitespace errors, and a targeted secret-pattern scan found no matches. No bundle rebuild was needed because this is HTML/CSS only. Review the two copy/style lines first; physical device typography and the business claim still rely on owner review. The owner previously authorized pushing site updates to this repository; push verification follows this record.

## 2026-12-17 · Reference tool settings and motion

**Goal / baseline.** Owner requested the Robotic arms, Load hauler and Sweeper animations to match the linked Pehelwan artifact. Clean master was f17c3d481aa1fb93a51d930b03162b176fda48c9 before changes. The local tools already model two articulated arms, stacked crates and a brush sweeper, but all three appear over the same crop field. Browser inspection of the user-linked artifact showed a tomato vine polyhouse for arms, a marked paved yard for the crate hauler, and the paved yard with a separate wheeled brush unit for the sweeper. The active reference tool cards and descriptions change with scroll or clicks.

**Decision before implementation.** Keep the existing robot/tool geometry and native scroll path. Add local, procedural 3D polyhouse and yard groups that fade by Arms chapter progress, and use the existing field floor shader to become paving between the hauler and sweeper. Preserve the pinned five-card interface, copy, clock, drone past and render quality settings. A direct import of the original artifact's animation source is unavailable, so these are visual reconstructions of observed positions/settings. The trade-off is modest added geometry; the new meshes are bounded and hidden outside the tool section. Revisit if measured trackpad performance regresses.

**Done / ownership.** `source/src/tool-scenes.js` owns the vine/fruit, rails and yard markings. It creates 780 instanced leaves and 190 instanced fruit at startup; `main.js` reads the scroll phase and changes their shared opacity, with no persistence. `main.js` also owns tighter camera framing and the mount transition; `site.js` is the rebuilt browser bundle. The arm scene shows a vine polyhouse; the load and sweeper scenes use gray paving and yellow yard lines. Arms and crates grow from their mount during a tool change instead of flying into the viewport. Native scroll, tool cards and the clock remain the controls. The finite procedural scene adds no new package, credential, destination or stored user data.

**Fresh verification.** Rebuilt with the pinned esbuild command below. `node --check site.js` succeeded and `node --test --test-isolation=none tests/timeline.test.mjs` passed 5/5. A browser walkthrough checked the three tool poses and card selection at desktop size, the hauler at 390 × 844, the hauler-to-sweeper change and the exit into the red comparison. No browser warnings/errors appeared in the final preview. The three tool groups reverse with scroll because their phase amounts derive from section progress; a separate physical trackpad reversal check is still needed. The previous WebGL fallback check predates this change; no new fallback run was performed.

**Limits / recovery.** These are reconstructions of the visible artifact, not an exact source import. The live artifact source was unavailable, and physical trackpad/Safari feel remains for the owner to verify. Review `source/src/tool-scenes.js` and the `main.js` framing/phase diff, then the generated bundle. Previous revision f17c3d4 is the recovery point; a normal revert of this cohesive change followed by rebuild and visual checks is the rollback path, after preserving any later work. No rollback was executed. The owner previously authorized pushing to this repository; push verification follows this record. Keep the original Downloads archive and unrelated files untouched.

## 2026-12-17 · Trackpad scroll and camera continuity

**Reported / baseline.** The owner reports uneven scrolling and animation transitions on a laptop trackpad. Clean master at 074faef3c43586d94e79e020633cfb12c5ce6b2a; that revision was pushed and verified. The new local benchmark fixture compares that bundle with the working build, using the same 22-second field traversal in one foreground browser tab at a time.

**Decision before changes.** Keep native trackpad/touch/keyboard scrolling. Remove the abrupt 12%-viewport catch-up clamp from normal film following, use time-based camera damping, and keep explicit deep links/reduced motion immediate. Reduce distant tree geometry and unnecessary crop shadow passes; cap rendering pixels before waiting for slow frames. Spread the leaf-to-driving transition across the end of the sensing chapter, matching the next camera pose. This avoids introducing a scroll interception library or new runtime dependency. Trade-offs are modestly softer distant detail and a longer camera response. Verify frame intervals, reversal/settling and camera boundary continuity, plus actual browser composition. Physical trackpad feel still needs owner confirmation.

**In progress / recovery.** Capture baseline, implement narrowly, repeat the same measurement and visual path. Preserve 074faef as the recovery point; do not rewrite history or alter contact destinations. Revisit quality settings if measured frame delivery or visual quality regresses.

**Done.** Native scrolling remains unchanged. Film following now uses 120 ms easing and a 75%-viewport maximum lag; jumps over three viewports and reduced motion still position directly. This removes the old one-frame jump on ordinary flicks. Pointer camera drift now uses elapsed time. The eye reversal is masked by its small aperture, and the sensing camera arcs back to the next driving pose while the scan colours fade. The robot stays present behind the eye camera and enters the pullback naturally. Captions fade during that handoff.

**Rendering decision / trade-off.** Early lighter-film attempts still produced uneven tail latency. The final default uses one direct scene render, soft contact shadows, fewer invisible horizon/ground subdivisions, and at most 1.2 million rendering pixels (pixel ratio also capped at 1.5). Full-screen floating-point film buffers, repeated blur/ray passes and dynamic shadow maps are bypassed. This gives up fine moving shadows and photographic post-processing while preserving geometry, lighting, live plant vision, text and layout. Scene shaders prepare asynchronously behind the usable poster. The readiness change triggers a first 3D frame even when reduced motion has stopped the animation loop.

**Fresh checks / evidence.** Build and `node --check site.js` succeeded. All 5 tests passed with `node --test --test-isolation=none tests/timeline.test.mjs`, including strengthened flick response and existing settling, reversal, frame-rate and clock checks. `tests/scroll_benchmark.py` parses successfully and binds only to 127.0.0.1. Run `python tests/scroll_benchmark.py 074faef`, then visit `/baseline/` and `/candidate/` at port 4185 sequentially in a visible 1280 × 720 browser. Exact outputs and failed/intermediate attempts are in `docs/scroll-performance-2026-12-17.json`. Baseline: 815 frames over 22 seconds, median 33.1 ms, p95 34.0 ms. Balanced rendering: 1078 frames, median 16.7 ms, p95 33.4 ms. Frames over 25 ms fell from 462/815 (57%) to 143/1078 (13%). Rare hitches remain: p99 was 66.4 ms versus 50.2 ms before. These results are not a locked-60-fps claim.

**Browser path / boundaries.** Visually inspected the hero, eye/plant scan, leaf closeup, pullback and return toward the driving view. Reverse scrolling and the midnight endpoint worked. A fixture overriding the JS reduced-motion query confirmed the first 3D frame appears after shader preparation; a separate fixture returning null for WebGL confirmed the readable still fallback. The latter intentionally logged the WebGL failure. The normal final preview logged no errors/warnings for its URL. These fixtures test logic, not physical-device settings or hardware failure. No contact submissions were made. No dependency, runtime external destination, persistent user data or credential handling changed. Ownership remains in main.js (render flow/keyframes), timeline.mjs (following), world.js (geometry/scan shader) and index.html (caption timing); site.js is rebuilt output.

**Remaining / delivery.** Owner trackpad feel check, physical-phone/Safari checks and the previously recorded customer-release gates remain open. Review the source/rendering diff and the quality trade-off before public release. The same repository push is authorized by the earlier request. Commit/push verification is performed after this record. Recovery is an ordinary revert of this cohesive correction back to 074faef, after preserving any later user work; rebuild and check hero, eye, reverse scroll and both midnight endpoints. No rollback executed. Preserve the original archive and unrelated files.

## 2026-12-17 · Restore the requested Pehelwan design

**Goal and decision.** The owner supplied a blank screenshot and requested the original Pehelwan artifact exactly. Inspected the live artifact's hero, field scale, introduction, eye transition, plant scan, path planning and tools. Reuse the existing robot and field geometry, restore the reference's Anek Latin typography, field backgrounds, camera compositions, copy and section pacing. Keep the previously requested 10:10 AM landing and midnight endpoints.

**Root cause to fix.** The substituted studio sequence fades the entire view out at chapter boundaries and holds a fully black layer at the end of the camera zoom. Shortened section lengths amplify the blank interval. The reference keeps the robot in the field and opens its eye into the next scene. Use continuous camera bridges and a bounded eye aperture instead of a full-screen blackout.

**Recovery.** Clean master at cafe83836b0a010022c56af8067d6f4153cb76af before this edit. The previous push is verified. The reference's bundled source returned HTTP 403, so reconstruction uses its observed DOM styling and visual scenes plus the supplied local 3D source. Browser comparison will determine the remaining differences.

**Done.** Restored field-based Pehelwan scenes, Anek Latin typography, large background headlines, the Hindi introduction, the camera-eye transition, scan/path captions, five tool cards and the red comparison. Field-to-field transitions keep the canvas visible and blend camera positions. The eye opening never closes completely, and is cleared on direct jumps to ordinary sections or WebGL fallback. Film output retains alpha so the hero and Hindi titles sit between the sky and robot. The header still starts at 10:10 AM and reaches midnight in both directions. Native scrolling and the existing 75 ms visual smoothing remain.

**Ownership / inputs.** `pehelwan.css` owns the reference presentation and responsive overrides. `index.html` owns the revised copy and section order; the four past chapters retain their text/order. `main.js` owns camera keyframes, the bounded aperture and scene bridges; `film.js` preserves scene alpha. Camera keyframes remain fixed arrays of section progress, position, target, field of view and lighting options, interpreted locally with no storage. `site.js` is the generated bundle. The added Anek Latin variable font comes from Google Fonts (aneklatin/v11, latin subset); its SIL OFL is saved as `fonts/anek-latin-OFL.txt`. No package, credential, form destination or runtime network service was added. The existing contact path and limits still apply.

**Fresh verification.** Rebuilt using the pinned esbuild command below. `node --check site.js` succeeded. `node --test --test-isolation=none tests/timeline.test.mjs` passed all 5 tests. The chapter-order test now accepts HTML attribute ordering without changing its expected chapters. Browser inspection at desktop and a 390 × 844 viewport covered the hero, Hindi introduction, formerly blank transition, eye aperture, plant scan, tool cards, comparison and endpoint. Selecting Cargo bed changed the model, selected card and description. Home and End each showed 12:00 AM; the logo returned to 10:10 AM. The final browser log contained no errors or warnings. The mobile Hindi title fits, comparison row labels are white, and document width does not overflow. A local-reference check found no missing referenced assets or duplicate IDs. A targeted credential/private-key-pattern scan found no matches. Source/document whitespace checks passed. The generated bundle is excluded from the whitespace gate because bundled shader text contains existing trailing spaces.

**Limits / next.** This is a visual reconstruction, not a pixel-exact import of the artifact. Its camera paths and geometry use the supplied local film source; hero/intro sky is a CSS gradient to place the headlines behind the robot. Full fidelity requires the original artifact source. Physical-phone touch, Safari and business-claim validation remain open. Owner visual review and the previously recorded customer-release gates remain pending; no production-readiness claim is made.

**Status / rollback.** The owner previously authorized pushing this updated website to the same GitHub repository. This correction is prepared as one cohesive commit on master. Before committing, the remote master was verified as cafe8383, matching the local baseline. Commit/push verification follows outside this commit; hosting deployment is not part of this task. Review `index.html`, `pehelwan.css` and the camera/transition diff first, then the generated bundle. If rejected, recover the affected tracked files from cafe8383 only after preserving this revision, remove the three newly added font/style files only with authorization, rebuild and repeat the hero/clock/scan checks. No rollback was executed. Do not alter the original Downloads archive or unrelated user files.


## 2026-12-17 · GitHub upload

**Authorization and scope.** The owner requested committing and pushing the updated website to swastikchauhan28/mama_robotics_website. The remote advertised no branches or tags. Use the existing local master branch for the initial commit.

**Verification.** Fresh JavaScript syntax check succeeded and all five timeline tests passed. The 20 project files total approximately 1.89 MB. A targeted private-key and credential-pattern scan found no matches. Git whitespace review found trailing spaces in bundled Three.js shader strings. Those generated strings are retained. The HTML trailing space was cleaned. Earlier browser verification and the outstanding physical-phone and Safari checks are recorded below.

**Review guide.** index.html and journey.css define the two story directions. source/src/timeline.mjs and main.js connect native scrolling to the clock and scenes. film.js limits farmer-light drawing to the visible count and adapts effects to rendering speed. site.js is the built entry point. The included fonts and images are the supplied website assets.

**Recovery and status.** This initial Git commit becomes a versioned recovery point. Push verification is performed against the remote branch after upload. Hosting configuration and public release acceptance remain separate work.


## 2026-12-17 · Smoother scrolling

**Decision before implementation.** Briefly ease the film's response to native scroll input and drive camera, captions and clock from that same displayed position. Use the browser's smooth scrolling for chapter links. Replacing wheel and touch handling would also change keyboard, touch and scrollbar behaviour. Bound the visual lag, settle exactly on the requested position and use immediate positioning for reduced motion, initial navigation and large jumps. Reduce avoidable GPU work before adding new rendering effects. Revisit the tuning after physical-device feedback.

**Baseline.** Unborn master branch with the preceding local site untracked. Browser bundle SHA-256 3988aea4631f19d44ee8ccb9aff5734a882b3221f4df2c3721293d87fba89e2b. A temporary copy of the affected files provides a pre-edit recovery point.

**Done.** Normal manual scrolling now uses a 75 ms exponential camera response, with lag limited to 12% of the viewport. Touch, wheel and keyboard input stay native. Direct links animate with native browser scrolling and accept interruption. Reduced motion, deep-link startup and large scrollbar jumps position the film directly. Farmer lights draw only the visible count, and sustained slow frames reduce shadow and blur work. The trade-off on slower devices is softer bloom and less crop-shadow detail.

**Verification.** Fresh build with the pinned command below. `node --check site.js` succeeded. `node --test --test-isolation=none tests/timeline.test.mjs` passed 5 tests, including the new reversal, settling, bounded lag and frame-rate checks. The old and new bundles were exercised in separate same-size WebGL tabs at 1280 × 720. After a 2.5 s warm-up the local timing fixture issued identical 60 px scroll increments from hero toward reach and back along a 6.5 s cosine path. The original recorded 227 frame intervals, median 33.0 ms and 95th percentile 49.9 ms. The new build recorded 290 intervals, median 16.7 ms and 95th percentile 33.5 ms. Both saw three intervals longer than 50.5 ms. These are single browser runs, not a device-wide frame-rate guarantee.

**Browser path.** Open the hero at 10:10 AM, select the drone link, page up to 1,25,000 and page down to reverse the count. Home and End each reached 12:00 AM. The Pehelwan link and return-to-hero link worked. A 390 × 844 viewport check showed the first farmer and returned to 10:10 AM. The desktop walkthrough logged no warnings or errors.

**In progress / next.** Owner feel check with the target mouse or phone. Actual touch hardware and Safari performance remain unverified. No commits, pushes or deployment.

**Do not touch.** Preserve the original Downloads archive and the existing uncommitted project. The pre-edit ZIP was created in ephemeral sandbox storage. Its continued availability could not be confirmed. The original Downloads archive remains available as the earlier film baseline.

## 2026-12-17 · Local preview verified

**Done.** The hero opens at 10:10 AM. Scroll up for farmer reach, the original 2023 paragraph, the spraying scene and after-sale support. Scroll down for the changing field, Pehelwan, plant sensing, tools, the future field and enquiries. The field light follows the story minute. The header and chapter links work throughout, with a user-initiated day playback control.

**In progress.** Owner review. All files are local and uncommitted. There was no earlier checkout revision or release to compare against. An inspection of the linked remote returned no HEAD.

**Broken or risky.** The browser checks covered desktop and a 390 by 844 responsive viewport, including a real 3D render. Physical-device touch performance, Safari, live SMS delivery, the company figures and final robot specifications remain unverified. A browser fixture returned null for WebGL to check fallback text and time. Physical hardware is outside this website's scope.

**Next.** Review the supplied claims, the two time directions, and the contact destinations on an actual phone before a public release. The owner can walk through what scroll position drives, what happens without WebGL and where a completed enquiry goes.

**Do not touch.** The original archive, remote repository and live services. To compare or recover the old film, unpack the recorded ZIP into a separate empty directory. Its HTML and bundle belong together. The ZIP is a recoverable baseline, with no verified production release history.

### Review the implementation

- `index.html` provides the story copy, the physical order of sections and the existing contact form. `film.css` carries the supplied film styling. `journey.css` adds hero framing, the clock, directional links and responsive styles.
- `source/src/main.js` measures section bounds on layout changes. Native scroll and chapter links select a camera track, caption visibility, count and clock. The four earlier chapters are laid out above the landing point. The counter and word reveal run in reverse physical order so they build when the reader scrolls up.
- `source/src/timeline.mjs` maps a scroll position to integer minutes in the closed range 0 through 1440. Only formatting wraps the endpoint to midnight. Bounds and the last painted minute are tab-local memory. No server clock, user account or persistent tracking is involved.
- The supplied `model.js`, `world.js`, `studio.js` and `film.js` own the meshes, ground, lighting and post-processing. `site.js` is the built browser entry point. The six imported images and two fonts are byte-identical to their archive entries. The archive credits Inter and Anek Devanagari under SIL OFL.
- All page resources load from the same site. The supplied service-centre link, telephone links and user-initiated SMS/clipboard enquiry remain the contact paths. The place field is limited to 100 characters and inserted as text or encoded in the SMS link. No credentials, database, CRM, new external destination or deployment are part of this change. Review the actual recipient numbers before release.
- Three.js 0.160.1 (three.js maintainers, npm package `three`) is bundled for rendering. esbuild 0.25.12 (Evan Wallace, npm package `esbuild`) is a development tool. The runtime uses local assets. GPU limits and context loss can change visual quality. Browsers without WebGL use stills, with the count, scroll navigation and clock handled independently.

### Build and repeat checks

From the project directory in PowerShell, these commands rebuild the static bundle using a temporary tool directory. Node and npm are needed only to rebuild and run the automated tests.

```powershell
$filmTools = Join-Path ([IO.Path]::GetTempPath()) 'mama-field-film-tools-20261217'
npm.cmd install --prefix $filmTools --no-audit --no-fund --ignore-scripts --save-exact three@0.160.1 esbuild@0.25.12
$env:NODE_PATH = Join-Path $filmTools 'node_modules'
& "$env:NODE_PATH\@esbuild\win32-x64\esbuild.exe" source/src/main.js --bundle --minify --target=es2020 --outfile=site.js
node --check site.js
node --test --test-isolation=none tests/timeline.test.mjs
```

A fresh build produced the bundle. Syntax checking succeeded. Three tests passed, including all 1,441 minute positions on three differently proportioned layouts, noon and both midnights, and the four-section upward order. A static inspection checked internal links, referenced files, duplicate IDs, the exact supplied paragraph and common credential patterns. No dedicated secret scanner was installed.

The desktop and phone browser review found headline overlap and a wrapping phone header button. After adjusting the camera and header, repeat inspection showed the headline above the machine and both phone controls in the viewport. The phone view had no horizontal overflow. The final browser path checked hero → drone link → counter from 1 to 1,25,000 → paragraph → spray → support → midnight. The return link restored 10:10 AM. The downward path crossed noon, the future scene and the following midnight. The phone drone chapter reloaded at one farmer. Day playback advanced and paused. No console warnings or errors appeared during the final normal forward walkthrough. The forced no-WebGL fixture separately reached 1,25,000, and the clock worked at both ends.

## 2026-12-17 · Initial plan and recovery point

**In progress.** Assemble the user's two reference journeys in the empty local checkout. Git reported an unborn master branch and no working files. The supplied final film edition is the baseline. Its SHA-256 is 3BBE0A1C4DE87C9633B51A2DDB500B04DBE2AD3DE5833A01D5BEE2CE881F0F0D. There is no verified release revision.

**Decision before implementation.** Use a single native scrolling document with the drone chapters physically above the hero. Scroll position drives both the chapter and the clock, so wheel, touch, keyboard and reverse scrolling agree. A wheel-controlled scene switcher would interfere with browser navigation and touch. The hero is 610 minutes after midnight. The two ends are minutes 0 and 1440. Layout measurements must be refreshed when viewport or content size changes. Revisit if the owner wants separate chapter pages.

**Broken or risky.** Incoming material includes company-reported reach and development-stage robot specifications. These have not been independently verified. No live enquiries or hardware actions are part of the work.

**Next.** Check the four drone chapters when moving upward, Pehelwan when moving downward, both midnight endpoints, phone layout, and the no-WebGL path. Review the diff before publishing.

**Do not touch.** Preserve the original Downloads ZIP. No commits, pushes, hosting or changes to service contacts are requested.
