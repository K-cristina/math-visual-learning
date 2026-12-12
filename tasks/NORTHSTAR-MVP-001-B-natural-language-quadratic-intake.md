# NORTHSTAR-MVP-001-B — Natural-Language Quadratic Problem Intake

- **Status:** Ready for implementation after MVP-001-A baseline PR is merged or its code is incorporated without duplication
- **Priority:** P0
- **Stage:** Stage 3 — Interactive MVP prototype and validation
- **Governing decisions:** DR-003, DR-004
- **Product scope:** V1 Scope v0.2; quadratic functions only
- **Capability contracts:** PS-005 CAP-01, CAP-02, CAP-03, CAP-04, CAP-06
- **Quality gate:** PS-002 Mathematics Quality Rubric v0.1
- **Base implementation:** NORTHSTAR-MVP-001 expression-based prototype

## 1. Objective

Extend the current interactive prototype from accepting only a quadratic expression to accepting a short natural-language quadratic-function problem, identifying the mathematical expression and requested target, and presenting a target-aware explanation using the existing deterministic quadratic engine.

The goal is a real learner-facing text interaction, not a general AI solver. Keep the implementation narrow, inspectable, and mathematically deterministic.

## 2. User story

As a high-school learner, I can type a short quadratic-function problem in ordinary Chinese, submit it, and receive an explanation that addresses what the problem asks, rather than only seeing a generic list of function properties.

Example:
- Input: 已知二次函数 y=x²-4x+3，求它的顶点坐标和最小值。
- Expected extraction: expression y=x²-4x+3; targets vertex, minimum.
- Expected output: recognized conditions, target, completing-square reasoning, vertex (2,-1), minimum -1, and the graph generated from the same coefficients.

## 3. In scope

1. Replace the expression-only field label with a natural-language problem input area.
2. Recognize one supported quadratic expression embedded in Chinese text, reusing the existing parser where possible.
3. Recognize a bounded set of explicit target intents:
   - vertex / vertex coordinates;
   - axis of symmetry;
   - maximum or minimum / extremum;
   - range;
   - x-intercepts / roots.
4. Produce a typed ProblemInterpretation containing:
   - original problem text;
   - extracted expression;
   - parsed coefficients;
   - recognized target(s);
   - unsupported or ambiguous spans;
   - interpretation status.
5. Generate an explanation that prioritizes the recognized target(s), while preserving the existing structured reasoning and graph.
6. When a target is omitted but a valid expression exists, provide a clearly labeled general quadratic-function analysis rather than inventing a requested task.
7. Provide explicit clarification/unsupported states when the expression or requested target is ambiguous or outside the supported subset.
8. Add tests for extraction, intent detection, ambiguous inputs, unsupported inputs, and end-to-end target-aware output.

## 4. Out of scope

- Image upload, OCR, handwriting recognition.
- Arbitrary algebra, systems, inequalities, geometry, or non-quadratic topics.
- Free-form multi-turn tutoring or student answer collection.
- Student profiles, progress tracking, analytics, or personalization.
- Calling a third-party LLM from the browser.
- Selecting a model provider, exposing secrets, or adding a paid external service without a separate approved technical decision.
- Deployment or production data collection.

A server-side AI reasoning adapter may be proposed as a later task after this deterministic text-intake slice is validated. Do not introduce a provider or backend architecture by assumption.

## 5. Contract

### Input

NaturalLanguageProblemSubmission:
- submissionId
- text
- locale (initially zh-CN)
- submittedAt

### Output

QuadraticProblemInterpretation:
- status: success | needs_clarification | unsupported
- originalText
- expressionText (nullable)
- analysis (nullable; existing deterministic Analysis type)
- targets: vertex | axis | extremum | range | roots
- unresolvedSpans
- message

The interpretation must preserve the original text and must not silently rewrite the problem. Keep parsing/intent logic separate from React presentation.

## 6. Acceptance criteria

- [ ] A learner can submit a short Chinese natural-language quadratic problem.
- [ ] The system extracts exactly one supported quadratic expression without changing its coefficients.
- [ ] The system recognizes the bounded target intents listed above.
- [ ] The explanation answers the recognized target(s) first and remains mathematically consistent with the existing engine.
- [ ] A graph, if shown, is generated from the same parsed coefficients as the explanation.
- [ ] Missing target is labeled as general analysis, not treated as a learner request.
- [ ] Multiple candidate expressions, unreadable/unsupported notation, and materially ambiguous requests return explicit clarification/unsupported states.
- [ ] Existing expression parser and analysis tests continue to pass.
- [ ] New parser/intent tests cover positive, negative, and ambiguous examples.
- [ ] npm test and npm run build pass in CI.
- [ ] No LLM/API secret is added to browser code.
- [ ] Desktop and mobile input/readability are manually checked and evidence recorded.

## 7. Minimum test fixtures

| Input | Expected behavior |
|---|---|
| 已知二次函数 y=x²-4x+3，求顶点坐标。 | success; expression extracted; target vertex |
| 函数 y=-2x²+4x-5 的对称轴是什么？ | success; target axis |
| 求 y=x²-4x+3 的最小值和最小值点。 | success; targets extremum and vertex |
| 已知 y=x²-4x+3，写出值域。 | success; target range |
| 求 y=x²-4x+3 与 x 轴的交点。 | success; target roots |
| 已知二次函数，求它的顶点。 | needs_clarification; expression missing |
| 已知 y=x²-4x+3 和 y=x+1，求交点。 | unsupported or needs_clarification; multiple expressions / outside supported task |
| 解 x²-4x+3<0。 | unsupported in this slice; inequality solving is not included |
| 求函数的导数。 | unsupported; outside quadratic V1 capability subset |

## 8. Implementation constraints

- Reuse src/quadratic.ts; do not duplicate mathematical formulas in the UI.
- Introduce a pure parser/intent module (for example src/problemParser.ts) with unit tests.
- Keep the UI thin; presentation consumes a typed interpretation object.
- Do not add backend dependencies unless a separate decision is recorded.
- Do not change V1 scope or the existing one-way learner journey.
- Do not label output as teacher-reviewed or approved example without review evidence.

## 9. Handoff and validation

Before coding:
1. Read AGENTS.md, product/northstar-v1-scope.md, this task, the CAP-01–CAP-06 contracts, and the PS-002 rubric.
2. Inspect the current MVP-001-A branch and avoid duplicate or conflicting changes.
3. Confirm the exact base commit/branch in the PR description.

Before marking complete:
1. Run unit tests and production build in CI.
2. Verify the sample fixtures and mathematical results.
3. Inspect desktop and mobile behavior.
4. Record screenshots or reproducible manual QA steps in the PR.
5. Request independent review; do not self-approve.
6. Keep the PR open until human acceptance.

## 10. Dependencies and release gate

This task depends on the expression-based prototype from NORTHSTAR-MVP-001-A being merged or safely incorporated. Its current GitHub Actions run passed for commit 777b8b29c9a8a0e8c33164486250c657518bfeda, but the PR remains Draft and has no recorded review submissions. Do not treat the successful CI run as human acceptance.

This slice is a development milestone, not a controlled release. Student usability testing with at least five target learners remains a later validation gate and must be recorded separately.
