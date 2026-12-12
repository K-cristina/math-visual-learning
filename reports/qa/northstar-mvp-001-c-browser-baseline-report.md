# NORTHSTAR-MVP-001-C — Browser Baseline Verification Report

- **Task ID:** NORTHSTAR-MVP-001-C (baseline verification step only)
- **Objective:** Verify the existing quadratic-function prototype in a real browser before the linear-function implementation. No feature work was performed.
- **Scope / non-goals:** Browser smoke test on desktop and mobile, fresh automated regression checks and evidence. No changes to quadratic calculation, API, UI behavior, dependencies or scope. No linear function was implemented. No deployment and no merge to `master`.
- **Status:** Baseline verified with one pre-existing cosmetic console error documented below. Functional quadratic journey and non-success handling are intact.

## 1. Repository and commit

| Item | Value |
|---|---|
| Repository | https://github.com/K-cristina/math-visual-learning |
| Task baseline commit | `9a3220ff85aedbdd656c04fbc683184b87cb4e9f` |
| Local checkout before work | `6eba2df9b04dcd79858ebe887109c305214363a2` |
| Sync action | `git fetch origin` then `git checkout master && git merge --ff-only origin/master` (fast-forward, 18 commits) |
| Verified HEAD | `9a3220ff85aedbdd656c04fbc683184b87cb4e9f` — matches task baseline and latest `master` |
| Evidence branch | `northstar-mvp-001-c/browser-baseline-verification` |

Files inspected before testing: `AGENTS.md`, `README.md`, `package.json`, `tasks/NORTHSTAR-MVP-001-build-interactive-quadratic-prototype.md`, `tasks/NORTHSTAR-MVP-001-C-linear-function-user-journey.md`, `src/App.tsx`, `src/contracts.ts`, `src/quadratic.ts`, `src/quadratic.test.ts`, `server/reasoner.ts`, `server/reasoner.test.ts`, `server/app.ts`, `server/app.test.ts`, `vite.config.ts`.

The current app is still the quadratic-only React/Vite prototype behind a Node reasoning API. `README.md` reflects an older quadratic-only branch note, while `DR-006` in the current `master` expands the approved V1 topic boundary; this documentation drift is outside this baseline task.

## 2. Environment and browser versions

| Component | Version |
|---|---|
| OS | Microsoft Windows 11 专业版, 10.0.22000, 64-bit |
| Browser | Google Chrome 153.0.8010.53 (headless, DevTools Protocol driven) |
| Node.js | v22.23.4 |
| npm | 10.9.9 |
| Vite / Vitest | 6.4.6 / 5.1.2 |
| Desktop viewport | 1280 × 900 CSS px, DPR 1 |
| Mobile viewport | 390 × 844 CSS px, DPR 2, mobile emulation enabled |

Dependencies were already installed (`node_modules/.bin/vite` present); `npm install` was therefore not re-run. No dependency versions or manifests were changed.

## 3. Startup results

Commands run in two separate terminals from `E:\Github\math-visual-learning`.

Terminal 1 — `npm run dev:server`:

```
> northstar-mvp-001@0.1.0 dev:server
> tsx watch server/index.ts

Northstar reasoning API listening at http://127.0.0.1:8787
```

Terminal 2 — `npm run dev`:

```
> northstar-mvp-001@0.1.0 dev
> vite

  VITE v6.4.6  ready in 454 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.3.57:5173/
```

Reachability check: `GET http://127.0.0.1:8787/api/health` → HTTP 200, body `{"status":"ok","service":"northstar-reasoning-api","version":"0.1.0"}`; `GET http://127.0.0.1:5173/` → HTTP 200. Both servers started without startup errors.

## 4. Desktop browser smoke test

Evidence: `reports/qa/baseline-c/desktop-initial.png`, `desktop-success.png`, `desktop-unsupported.png`, and `evidence.json`.

| # | Check | Result | Observed evidence |
|---|---|---|---|
| 1 | App loads without runtime errors | Pass (with cosmetic 404, see §7) | `#problem` rendered; full initial page screenshot captured. |
| 2 | Valid quadratic example submitted | Pass | Input `已知二次函数 y=x²-4x+3，求顶点坐标和最小值。`; button click produced success result. |
| 3 | Original input displayed | Pass | `.original-problem p` exactly equalled the submitted string. |
| 4 | Explanation and mathematical results render | Pass | Target chips `顶点`/`最值`; answers `顶点坐标为 (2, -1)。`, `最小值为 -1，在 x = 2 时取得。`; 5 reasoning steps; stats `顶点(2, -1)`, `对称轴x = 2`, `开口向上`; conclusion `最小值：-1`, `值域：y ≥ -1`, `判别式：Δ = 4`, roots `x = 1` and `x = 3`. |
| 5 | Graph renders correctly | Pass | `svg.graph` present with 121 polyline points and a vertex marker; parabola opens upward with vertex visually at the minimum. |
| 6 | Unsupported input produces non-success state | Pass | Input `解 x²-4x+3<0。` → notice `当前原型暂不支持这类题目`, class `card notice notice-unsupported`, explanatory message, no answer panel. |
| 7 | Loading / submission behavior | Pass | Fetch was slowed by 900 ms as a QA probe: submit button became disabled with label `正在分析…`, form `aria-busy="true"`; result appeared after the response and no duplicate submit occurred. |

## 5. Mobile browser smoke test

Evidence: `reports/qa/baseline-c/mobile-success.png`, `mobile-unsupported.png`, and `evidence.json`. Viewport 390 × 844, DPR 2, mobile emulation on.

| # | Check | Result | Observed evidence |
|---|---|---|---|
| 1 | Main input usable | Pass | Textarea accepted the full Chinese problem; typed value matched exactly. |
| 2 | Submit action accessible | Pass | `button[type=submit]` visible and clickable in the single-column layout. |
| 3 | Explanation text readable | Pass | `.answer-text` computed font size 18 px; reasoning steps and conclusion stacked in one readable column. |
| 4 | Graph visible and not clipped | Pass | SVG bounding box x=35, width=320 within 390 px viewport; 121 points and vertex marker present. |
| 5 | No horizontal overflow | Pass | `body.scrollWidth = 390`, `window.innerWidth = 390` in both success and error states. |
| 6 | Error / unsupported state readable | Pass | Notice heading computed font size 24 px; clear unsupported message; no answer panel. |

Note: graph bounding-box `y` values in `evidence.json` are large because full-page screenshots temporarily expand the capture surface; horizontal clipping checks use `x` and `width`, which remain viewport-relative.

## 6. Screenshots and machine-readable evidence

All files under `reports/qa/baseline-c/`:

- `desktop-initial.png`, `desktop-success.png`, `desktop-unsupported.png`
- `mobile-success.png`, `mobile-unsupported.png`
- `evidence.json` — per-scenario checks, DOM observations, console errors and screenshot paths
- `npm-test.log`, `npm-build.log` — fresh command output
- `../northstar-mvp-001-c-browser-baseline.mjs` — reproducible CDP script used for this baseline

## 7. Console and runtime errors

| Scenario | Errors | Details |
|---|---|---|
| Initial desktop page load | 1 network console error | `Log.entryAdded`, level `error`: `Failed to load resource: the server responded with a status of 404 (Not Found)`, URL `http://127.0.0.1:5173/favicon.ico`. No JavaScript exception; page rendered normally. |
| Desktop success | 0 | No `Runtime.exceptionThrown`, no console error/warning, no error-level log entry. |
| Desktop unsupported | 0 | Same. |
| Mobile success | 0 | Same. |
| Mobile unsupported | 0 | Same. |

The only console error is a missing favicon. It is a cosmetic, pre-existing issue and was deliberately not fixed because this task forbids unrelated repairs. Reproduction: start `npm run dev`, open `http://localhost:5173/`, and observe the network console entry for `/favicon.ico`.

## 8. Automated regression checks (fresh run on this baseline)

Run from uppercase `E:\Github\math-visual-learning` in PowerShell.

| Command | Result | Exit status | Actual output summary |
|---|---|---|---|
| `npm test` | Pass | 0 | `Test Files 4 passed (4)`, `Tests 52 passed (52)` — `src/quadratic.test.ts` 19, `server/intake.test.ts` 7, `server/reasoner.test.ts` 22, `server/app.test.ts` 4. Duration 475 ms. |
| `npm run build` | Pass | 0 | `tsc -b`, server TypeScript compile and `vite build` succeeded; `30 modules transformed`; `dist/index.html 0.38 kB`, CSS 4.42 kB, JS 231.54 kB; build completed in 1.52 s. |

These results were produced during this task, not copied from previous reports. Logs are in `reports/qa/baseline-c/`.

## 9. Defects and reproduction steps

1. **Missing favicon (cosmetic, pre-existing).** Reproduce: run `npm run dev`, open `http://localhost:5173/`, inspect browser console/network. Expected: no errors. Actual: one 404 for `/favicon.ico`. Impact: none on submission, explanation, graph or non-success states. Not fixed, per task constraint.
2. **Documentation drift (observation, not a functional defect).** `README.md` still says the prototype is developed on `northstar-mvp-001/interactive-quadratic-prototype`, while the verified code is on `master` at `9a3220f` with DR-006 approved. No action taken in this baseline task.

No functional defect was found in the quadratic browser journey or its non-success handling.

## 10. Overall assessment

The quadratic prototype baseline is **verified** on the requested commit `9a3220f`: both servers start, a valid Chinese quadratic problem submits and renders an explanation with mathematically consistent results and graph, unsupported input is handled visibly, and layout works on desktop and mobile viewports without horizontal overflow. Fresh automated tests and build pass.

The only recorded console error is the missing favicon; it does not invalidate the baseline. This task did not implement linear functions, modify quadratic calculation logic, add dependencies, refactor unrelated code, deploy, or merge. The evidence is committed on a separate branch and submitted as a Draft PR for review. Student usability validation and the linear-function implementation remain separate tasks.
