# NORTHSTAR-MVP-001-B — Implementation Report

- **Status:** Implementation complete; PR open and ready for independent review. Not merged, Issue #10 not closed.
- **Branch base:** task card states `4669c4cb51aa627c65cb5228061500e11d6fc649` (PR #3 merge). The task also requires branching from **latest master**, which is `6eba2df9b04dcd79858ebe887109c305214363a2` (PR #11 merge). The branch was created from the latest master. The old `northstar-mvp-001/natural-language-intake` branch was not used.
- **Branch:** `northstar-mvp-001/natural-language-intake-v2`
- **Related issue:** #10 (left open)

## 1. Changed files

| File | Change |
|---|---|
| `server/intake.ts` | New pure module: problem-classification, expression extraction with source span, structured target recognition. |
| `server/explanation.ts` | New pure module: target-ordered reasoning steps, per-target answers, target-aware structure and strategy. |
| `server/reasoner.ts` | Rewires provider to the two new modules; preserves four states and provenance; exposes structured target data. |
| `src/contracts.ts` | Adds `QuadraticTarget`, `TargetAnswer`, and `targets` / `primary_target` / `target_labels` / `answers` fields. |
| `src/App.tsx` | Original problem retention, target chips, top-priority answer panel, distinguishable status states, repeated-submit guard. |
| `src/styles.css` | Styles for clarification / unsupported / failed states, answer panel and target chips. |
| `server/intake.test.ts` | New pure parser/intent tests. |
| `server/reasoner.test.ts` | Extended end-to-end fixtures for all required mathematical cases. |
| `.gitignore` | Excludes local build output, dependencies and QA scratch files from the PR. |
| `reports/qa/*` | Browser QA screenshots, JSON observations and the reproducible CDP QA script. |
| `reports/reviews/NORTHSTAR-MVP-001-B-implementation-report.md` | This report. |

## 2. Existing functionality reused

- `src/quadratic.ts`: unchanged deterministic parser, coefficient analysis, discriminant, stable root calculation, `fmt` and `graph`.
- `ReasoningProvider` interface and `createApiServer` in `server/app.ts`: unchanged API surface and request validation.
- Source-span provenance and the four `StageStatus` values from `src/contracts.ts`.
- Existing CI workflow (`npm install`, audit summary, `npm test`, `npm run build`).
- Existing one-way React journey; no multi-turn flow, no LLM provider, no secrets, no database.

## 3. New functionality

- **Expression intake:** exactly one explicit `y = ...` / `f(x) = ...` expression is extracted; its original source span and original problem text are preserved. Multiple candidates remain a clarification case, never an arbitrary choice.
- **Target recognition:** bounded targets `vertex`, `axis`, `extremum`, `range`, `roots`, `opening`; `最小值点` / `最大值点` map to vertex and also retain the extremum wording; `与 x 轴的交点` maps to roots; `根据` and standalone `交点` no longer create false targets. No target is labelled `overview`.
- **Target-aware explanation:** requested targets determine which derivation steps appear, their order, the direct answers and the strategy rationale. Unrelated sections are omitted for focused requests. Roots distinguish two / one repeated / no real roots. Range and extremum use the same vertex and opening analysis as the graph.
- **States:** inequality symbols, `不等式` and non-quadratic topics return `unsupported`; missing or multiple expressions return `needs_clarification`; failures remain typed.
- **UI:** direct answers appear before detailed reasoning; original problem and recognized targets are visible; loading state disables the button and has a guard in the submit handler; clarification and unsupported states use different visual treatments.

## 4. Tests added

`server/intake.test.ts` covers classification, expression spans, multiple expressions, all bounded targets, and false-positive words.

`server/reasoner.test.ts` covers the required fixtures:

| # | Case | Evidence |
|---|---|---|
| 1 | Upward parabola, positive discriminant | `y=x²-4x+3`, vertex `(2,-1)`, Δ=4, roots `[1,3]` |
| 2 | Downward parabola / negative discriminant | `y=-2x²+4x-5`, max `-3`, no roots |
| 3 | Zero discriminant | `y=x²-2x+1`, repeated root `1` |
| 4 | Negative discriminant | `y=x²+x+1`, Δ=-3, no real roots |
| 5 | Decimal coefficients | `f(x)=0.5x²+x-1`, vertex `(-1,-1.5)` |
| 6 | Missing linear term | `y=x²-4`, vertex `(0,-4)` |
| 7 | Missing constant term | `y=x²-4x`, axis `x=2`, roots `[0,4]` |
| 8 | Multiple targets | `最小值和最小值点` → `extremum + vertex`, order preserved |
| 9 | Missing expression | `已知二次函数，求它的顶点。` → `needs_clarification` |
| 10 | Multiple candidate expressions | `已知 y=x²-4x+3 和 y=x+1，求交点。` → `needs_clarification` |
| 11 | Unsupported inequality with symbol only | `解 x²-4x+3<0。` → `unsupported` |
| 12 | Unsupported non-quadratic | `求函数的导数。` → `unsupported` |
| 13 | x-axis intersection regression | `与 x 轴的交点` → success, roots step present, unrelated range step absent |
| 14 | General analysis | no target → `overview`, full property analysis labelled clearly |
| 15 | Algebra/graph consistency | `graph(analysis)` equals returned graph; provenance span matches original text |

## 5. Test results

- `npm test`: **52 passed** across 4 files (`src/quadratic.test.ts` 19, `server/reasoner.test.ts` 22, `server/intake.test.ts` 7, `server/app.test.ts` 4). No failures.
- `npm run build`: passed (`tsc -b`, server TypeScript compile, Vite production build).
- Local environment note: the shell's working directory had a lowercase drive letter (`e:\...`), which makes Vitest 5 fail during collection on Windows. Running the same command from `E:\...` passes. CI runs on Linux and is unaffected. Local dependencies were installed from a reachable npm mirror because the default registry was blocked by the environment proxy; no dependency versions were changed.
- CI: PR #12 check `validate` passed in 16s. Run: https://github.com/K-cristina/math-visual-learning/actions/runs/48940746884 (pull_request event, head `756cd86`, 2026-12-12).
- PR: https://github.com/K-cristina/math-visual-learning/pull/12 (open, not merged; Issue #10 remains open).

## 6. Desktop and mobile QA evidence

QA was executed against `npm run dev:server` + `npm run dev` with headless Chrome driven through the DevTools Protocol. Observations and screenshots are in `reports/qa/`.

| Scenario | Viewport | Observed | Evidence |
|---|---|---|---|
| Multi-target success | 1280×900 | Original problem preserved; chips `顶点` / `最值`; direct answers `顶点坐标为 (2, -1)` and `最小值为 -1，在 x = 2 时取得`; graph rendered. Loading probe: button disabled, text `正在分析…`, form `aria-busy=true`. | `desktop-success.png`, `desktop-success.json` |
| Missing expression | 1280×900 | `需要补充题目信息`, clarification-only styling, no fabricated answer. | `desktop-clarification.png`, `desktop-clarification.json` |
| Inequality | 1280×900 | `当前原型暂不支持这类题目`, unsupported-only styling, no answer. | `desktop-unsupported.png`, `desktop-unsupported.json` |
| Roots request | 390×844, mobile | Direct answer `有两个实数零点 x = 1 和 x = 3…`; graph visible; `body.scrollWidth = 390`, no horizontal overflow. | `mobile-success-roots.png`, `mobile-success-roots.json` |
| Multiple expressions | 390×844, mobile | Clarification state, no arbitrary selection, no horizontal overflow. | `mobile-clarification.png`, `mobile-clarification.json` |

The reproduction script is `reports/qa/qa-browser.mjs`; it requires local servers on ports 8787 and 5173 and a local Chrome installation.

## 7. Known limitations

- Only one explicit quadratic expression in Simplified Chinese; no OCR, modeling word problems, systems, inequalities, calculus or multi-turn tutoring.
- Target vocabulary is bounded to the phrases in the task card; unusual wording can fall back to general analysis instead of being inferred.
- Explanations are deterministic and labelled `draft`; they have not received teacher review or student-usability validation.
- The QA script uses machine-specific absolute paths for Chrome and output directories.
- No image input, accounts, analytics, personalization or external model provider is included, by design.

## 8. Remaining risks

- Independent mathematical and teaching-quality review of the new target-specific wording has not yet happened; no teacher-reviewed status is claimed.
- Student usability validation with at least five target learners remains a separate release-validation task.
- Windows drive-letter case can break local Vitest runs; CI and normal PowerShell launches use the uppercase path.

## 9. Review request

Independent review is requested from the project owner. The implementing agent has not approved or merged the PR, has not closed Issue #10, and makes no claim of MVP-001-A acceptance beyond the already merged PR #11.
