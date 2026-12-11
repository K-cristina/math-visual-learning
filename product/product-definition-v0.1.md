# Product Definition v0.1 — Discovery Draft

- Status: Proposed, not approved
- Stage: Problem Discovery and MVP validation
- Working name: Function Visual Learning Lab
- Last updated: 2026-12-11

## 1. Product direction

Explore whether dynamic graph interaction can help high-school students build mathematical relationships they can later use without visual assistance.

**Proposed value statement**

Help high-school students connect mathematical concepts, expressions, graphs, and problem conditions through dynamic exploration, then verify whether they can independently solve unfamiliar problems without graph assistance.

This is a hypothesis, not a validated value proposition.

## 2. Initial user and context

Initial research participants:

- High-school students, approximately ages 15–18.
- Include varied mathematics attainment levels.
- Include students who report understanding worked examples but struggle with independent problems.
- Include different genders as a comparison variable, without presuming gender explains the difficulty.

Initial sample proposal: 15 students for exploratory interviews and task observation. This is not a statistically representative sample.

## 3. Core product hypothesis

A structured learning sequence using dynamic graphs may help students understand parameter–graph relationships. That improved understanding may support independent solving and transfer when graph support is removed.

The causal chain remains to be tested:

Dynamic exploration → relationship understanding → representation mapping → independent application → transfer.

## 4. First learning topic

Proposed first topic: quadratic functions in vertex form:

`y = a(x - h)^2 + k`

Learning focus:

- `a`: opening direction and vertical scale / width;
- `h`: horizontal position of the vertex;
- `k`: vertical position of the vertex;
- combined parameter changes and constraints.

Keep the first unit tightly scoped. Do not expand to all functions, geometry, trigonometry, or analytic geometry before evidence supports expansion.

## 5. Proposed learning sequence

1. **Observe** — manipulate one parameter at a time and inspect the graph and expression.
2. **Predict** — predict the graph change before interaction reveals the result.
3. **Explain** — describe the relationship in words and/or mathematics.
4. **Combine** — reason about multiple parameters and specified graph constraints.
5. **Transfer** — solve a new problem with graph, hints, and feedback removed.

The final stage must not rely on the graphing tool. Otherwise the product measures tool use rather than independent transfer.

## 6. Discovery prototype scope

### Include in a testable prototype

- Correct 2D graph rendering for the selected quadratic family.
- Parameter controls for `a`, `h`, and `k`.
- Synchronized expression and graph.
- Prediction prompts before revealing graph changes.
- Short explanation prompts.
- A manually authored, reviewed set of independent application and transfer tasks.
- Deterministic answer checking where feasible.
- Basic event and response recording for research.

### Exclude for now

- Full AI tutor or conversational agent.
- Automatically generated and unchecked math questions.
- Full high-school curriculum or broad question bank.
- Adaptive learning paths.
- Accounts, subscription, gamification, social features, and leaderboard.
- Claims of personalized diagnosis.

## 7. Evaluation

### Primary outcome

Unsupported transfer performance: performance on unseen transfer items completed without graph interaction, hints, worked solutions, or answer feedback.

Report item-level and student-level results; do not rely only on a pooled accuracy percentage.

### Secondary outcomes

- Accuracy and quality of parameter–graph explanations.
- Accuracy of graph-change predictions.
- Ability to translate between expression, graph, and verbal description.
- Independent standard-problem performance.
- Hint and scaffolding dependence.
- Delayed retention after approximately 3–7 days, if feasible.

### Comparison

Where feasible, compare:

- Group A: dynamic graph exploration plus guided prediction and explanation.
- Group B: static graph and equivalent explanation / instructional content.

Keep topic, instruction content, time, and assessment difficulty as comparable as possible. With a small exploratory sample, results are descriptive and hypothesis-generating, not proof of efficacy.

## 8. Key risks and controls

| Risk | Control |
|---|---|
| Graph operation mistaken for understanding | Require prediction and explanation, not only slider use |
| Transfer task is too similar to training | Define near/far transfer criteria before testing |
| Different pre/post item difficulty | Use matched parallel forms and review them |
| AI-generated math error | Use reviewed items and deterministic verification |
| Small sample overinterpreted | Report individual patterns and uncertainty; avoid causal claims |
| Graph support remains during outcome test | Remove graph, hints, and feedback for primary transfer measure |

## 9. Exit decision

Do not approve full product development merely because a prototype works.

Proceed only when research shows:
- a recurring and clearly described learner difficulty;
- a plausible mechanism that dynamic exploration addresses;
- valid and mathematically correct learning tasks;
- a measurable improvement signal on unsupported outcomes, or a clear finding that the intervention needs redesign.

If the primary difficulty is instead reading comprehension, arithmetic fluency, prerequisite knowledge, or strategy selection, revise the intervention rather than forcing a graph-first solution.
