# Northstar Explanation Specification v0.1

- **Status**: Draft — EXPL-001 in progress; requires example testing and teacher review
- **Approved product baseline**: Northstar Product Definition v0.2
- **Related decision**: DR-003
- **Date**: 2026-12-11

## 1. Purpose

A Northstar explanation should help a learner move from seeing a correct answer to understanding the mathematical structure, why a method is appropriate, which conditions make the reasoning valid, and how to apply or adapt the reasoning independently.

This specification operationalizes three principles:

1. **Strategic motivation** — explain why an important step or method is considered.
2. **Error branches and counterexamples** — make relevant invalid reasoning visible and explain why it fails.
3. **Learner generation and testing** — give the learner meaningful opportunities to predict, choose, justify, complete, and verify reasoning.

This is a design specification, not evidence that the instructional approach is effective. Its components and rubric must be tested and revised.

## 2. Design constraints

- Mathematical correctness and applicability take priority over explanation richness.
- Do not force multiple solution paths. Include multiple paths only when they are genuinely distinct, valid, applicable, and instructionally useful.
- Do not force a graph, animation, or visual representation when it adds no explanatory value.
- Do not diagnose an individual student's misconception from the problem statement alone.
- Use student work as diagnostic evidence; otherwise label errors as common or plausible item-related risks, not as facts about the learner.
- Do not reveal every possible misconception. Select the smallest set of error branches that materially improves understanding.
- Distinguish curriculum mastery from transfer. A successful near-transfer item is not proof of general mathematical thinking.

## 3. Explanation unit

A problem explanation is assembled from the following components. Not every component needs equal prominence for every problem, but omissions should be intentional.

### 3.1 Problem interpretation
- Restate the givens, unknowns, target, constraints, and domain.
- Identify ambiguity in text or image interpretation.
- Ask for clarification when a material condition cannot be read reliably.

### 3.2 Mathematical structure
- Identify the mathematical objects and the relationships that matter.
- Separate relevant conditions from surface details.
- State the target relationship or subgoal that makes progress possible.

### 3.3 Strategy choice
For each important strategic move, make the following chain visible:

1. **Cue noticed** — What feature of the problem suggests this move?
2. **Goal** — What are we trying to obtain or simplify?
3. **Candidate strategy** — What method or transformation is being considered?
4. **Reason for selection** — Why is it suitable here, compared with a plausible alternative when comparison is useful?
5. **Validity conditions** — What assumptions, domain restrictions, exceptional cases, or equivalence conditions must be checked?

Do not add a generic paragraph saying “we use this method because it is convenient.” Tie the explanation to the actual structure of the item.

### 3.4 Reasoning path
- Present ordered steps.
- Explain the mathematical justification for non-obvious transformations.
- Preserve equality, inequality, domain, sign, and endpoint conditions.
- Distinguish an exploratory idea from a proven inference.

### 3.5 Error branch
When relevant, present:

- **Tempting move:** the plausible but invalid step or claim.
- **Why it is tempting:** the superficial cue or partial truth behind it.
- **Failure point:** the missing condition or invalid inference.
- **Counterexample or check:** a concrete case, sign test, domain check, or logical distinction that exposes the failure.
- **Repair:** the corrected reasoning.

Prefer error branches supported by the learner's submitted work. If there is no student work, label the branch as a common potential pitfall for this item.

### 3.6 Learner generation point
Insert a prompt at a meaningful decision point. Suitable prompt types include:

- Predict the effect of changing a parameter or condition.
- Choose between two plausible next steps and justify the choice.
- Complete a missing inference.
- State which condition must be checked before a transformation.
- Construct a counterexample to a claim.
- Explain why a method applies.
- Verify a result using a second representation or a special case.

A prompt is not meaningful if it merely asks the learner to repeat a sentence that has just been shown.

### 3.7 Feedback and independent check
- Respond to the learner's actual answer.
- Identify the specific valid part and the unresolved gap.
- Give a targeted hint or counterexample rather than immediately repeating the full solution.
- Return the reasoning task to the learner when feasible.
- Finish with a related problem or changed condition that removes the key support used in the explanation.

## 4. Progressive disclosure policy

Use the least amount of explanation needed to move the learner forward.

### Default sequence

1. **Orient:** show the interpreted problem and ask the learner to confirm or correct it when needed.
2. **Elicit:** ask what they notice or where they are stuck, if the interaction context supports it.
3. **Focus:** reveal the relevant mathematical structure and a concise strategic cue.
4. **Prompt:** ask the learner to predict, choose, justify, or complete the next important step.
5. **Respond:** use the learner's response to decide whether to give confirmation, a targeted hint, a counterexample, or a more explicit explanation.
6. **Reveal:** show the complete reasoning step after a reasonable attempt or when the learner requests direct explanation.
7. **Transfer:** ask the learner to solve a related problem with the original worked path, graph, or hint removed where appropriate.

### Reveal rules

- Do not withhold essential information indefinitely. A learner can request a direct explanation.
- Do not require interaction at every algebraic operation. Reserve prompts for conceptually meaningful decisions.
- If a learner is repeatedly stuck, reduce the difficulty of the prompt or provide a worked sub-step.
- If the learner is correct but cannot justify the answer, ask for the missing reasoning rather than treating the answer as full understanding.
- If the learner gives an incorrect answer, diagnose only what the response supports. Ask a discriminating follow-up when multiple misconceptions could explain it.
- Avoid punitive language and avoid treating response speed as evidence of ability.

## 5. Mathematical correctness and applicability gate

Before an explanation is used as a reference example or shown as a verified solution, check:

- All transformations preserve the required equivalence or explicitly state any change in solution set.
- Division by a variable expression handles the zero case.
- Squaring, taking roots, logarithms, substitutions, and cancellation respect their domain and sign conditions.
- Inequality transformations account for the sign of the multiplier.
- The domain and range are appropriate to the stated mathematical and real-world context.
- Equality cases, endpoints, and exceptional cases are handled.
- Every solution path reaches the stated conclusion.
- Any visual representation matches the symbolic relationship and stated parameter values.
- Units and contextual interpretations are consistent.

A mathematically invalid path must be rejected, not softened by a good explanation.

## 6. Explanation quality rubric (working draft)

Score each dimension from 0 to 2. Use reviewer notes; do not rely on the total score alone.

| Dimension | 0 — Missing/incorrect | 1 — Partial | 2 — Clear and effective |
|---|---|---|---|
| Strategic transparency | Steps are shown without explaining why they are chosen, or the rationale is wrong | Some key choices are motivated, but important cues or goals are implicit | Key strategic choices connect problem cues, goals, method, and justification |
| Condition awareness | Relevant assumptions or boundary conditions are omitted or mishandled | Some conditions are stated but not connected to the reasoning | Material conditions, exceptional cases, and method limits are checked explicitly |
| Error-branch quality | No relevant error branch, or an incorrect/misleading one | A plausible error is named but its failure is weakly explained | A relevant tempting error is traced to its failure and corrected with a valid check or counterexample |
| Learner agency | Learner only reads or repeats the solution | A prompt exists but mostly checks recall or has little diagnostic value | Learner makes a meaningful prediction, choice, justification, construction, or verification |
| Feedback usefulness | Feedback is generic, inaccurate, or simply repeats the answer | Feedback identifies correctness but gives limited guidance | Feedback responds to the learner's actual reasoning and gives a targeted next step |
| Transfer check | No independent application check | A near-identical exercise checks imitation | A reviewed related task changes representation, conditions, or context and tests independent reasoning |

**Gate rule:** A score cannot compensate for a mathematical correctness failure. Any critical mathematical error rejects the example pending correction. The rubric is provisional and must be calibrated during teacher review.

## 7. Output template

For a selected problem, use this authoring structure:

1. **题目理解** — 已知条件、目标、定义域/约束、歧义。
2. **关键数学结构** — 对象、关系、关键条件、目标子问题。
3. **先想什么，为什么** — 题目线索、策略目标、方法选择理由。
4. **推理过程** — 关键步骤及其数学依据。
5. **容易走错的分支** — 典型错误、失效原因、反例/条件检查、修正。
6. **轮到你推理** — 一个真正需要学生生成或检验的关键问题。
7. **针对性反馈** — 根据学生作答给出具体反馈与下一步提示。
8. **独立迁移** — 不依赖原解法提示的相关问题。
9. **质量记录** — 正确性检查、解释质量评分、审核人和未解决问题。

For a problem with no meaningful error branch or no useful visual representation, state that the component is not applicable rather than inventing one.

## 8. Evidence and diagnosis rules

- Problem statement only: analyze the problem and possible solution paths; do not claim to know the student's misconception.
- Problem plus final answer: identify answer-level discrepancy, but do not infer a unique reasoning process.
- Problem plus working: diagnose only errors visible in the submitted steps; mark alternative explanations when ambiguity remains.
- Problem plus learner explanation: use it as additional evidence, not unquestionable ground truth.
- Keep observations, interpretations, and hypotheses distinct in review records.

## 9. Candidate examples for EXPL-001

The first five candidate items are:

- **Q03:** parameter sign and magnitude; compare invariant and changing properties.
- **Q07:** predict how changing |a| affects a quadratic graph.
- **Q11:** convert general form to vertex form; explain completing-the-square motivation.
- **Q12:** connect roots, sign intervals, and quadratic inequalities; check endpoints and inequality direction.
- **Q13:** build a quadratic area model from a fixed-perimeter rectangle; preserve the real-world domain.

These are candidates, not approved golden examples. Check each item's mathematical correctness, curricular prerequisites, ambiguity, and suitability for the intended reasoning prompt before finalizing.

## 10. Validation plan and limitations

- Author conventional worked solutions and Northstar explanations for the same selected items.
- Have a qualified high-school mathematics teacher independently review mathematical correctness and instructional clarity.
- Record inter-reviewer disagreements and revise the rubric where criteria are ambiguous.
- Conduct a small formative student test before making causal claims.
- Evaluate correctness, explanation comprehension, strategy justification, error recognition, learner participation, and unsupported performance on a related item.
- If sample size or design is insufficient for causal inference, report descriptive and formative findings only.

This specification does not establish that the explanation design improves grades or produces general-purpose transfer. Those remain empirical questions for later validation.

## 11. Open questions

- How many prompts per problem preserve engagement without fragmenting the reasoning?
- What is a reasonable attempt threshold before revealing a full step?
- How should the system distinguish a knowledge prerequisite gap from a strategy-selection gap?
- Which transfer-task changes provide meaningful distance without introducing unrelated prerequisite difficulty?
- How reliably can different teachers apply the explanation-quality rubric?

These questions should be answered through the five examples, teacher review, and student testing rather than by assumption.
