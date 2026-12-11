# TASK-002-A — Quadratic Function Diagnostic and Transfer Test Set v0.1

- **Task ID**: TASK-002-A
- **Status**: Draft for expert review and pilot
- **Parent task**: TASK-002
- **Date**: 2026-12-11
- **Scope**: Quadratic functions in vertex form; diagnostic and transfer assessment
- **Important**: Researcher-authored draft. Not yet piloted with students or independently reviewed by a mathematics teacher.

## 1. Purpose

Create a bounded assessment instrument to observe how students understand, represent, apply, and transfer quadratic-function relationships.

The assessment distinguishes final-answer correctness, mathematical explanation, representation mapping, strategy selection, and dependence on graph, hint, or worked-example support. It is not a standardized test, psychometric instrument, or measure of general mathematical ability.

## 2. Assessment architecture

There are 15 item blueprints, each with two parallel numerical/contextual forms (A and B). This creates two 15-item forms, not a 30-item test administered in one sitting.

| Item range | Construct | Count | Support condition |
|---|---|---:|---|
| Q01–Q02 | Concept understanding | 2 | No dynamic graph; expression only |
| Q03–Q05 | Parameter–graph relationship | 3 | Static coordinate grid may be provided; no slider |
| Q06–Q07 | Graph-change prediction | 2 | No dynamic graph; prediction before any reveal |
| Q08–Q09 | Standard application | 2 | No graph, hints, or worked example |
| Q10–Q12 | Near transfer | 3 | No graph, hints, or worked example |
| Q13–Q15 | Far transfer | 3 | No graph, hints, or worked example |

**Primary outcome:** Q13–Q15 performance without graph assistance, hints, worked examples, or answer feedback. Report these items separately as well as together; three items alone are not a reliable high-stakes measure.

## 3. Administration rules

1. Administer Form A or Form B as the pre-test, and the other form as the post-test. Counterbalance form order across participants where possible.
2. Do not show the same numerical item in both pre- and post-tests.
3. Use the same time limit, instructions, and support conditions across forms.
4. Do not provide correctness feedback during either assessment.
5. For Q03–Q05, a plain static coordinate grid can be provided. No dynamic manipulation or slider is allowed.
6. For Q06–Q07, collect the prediction before revealing or drawing any graph. The administrator must not reveal the result during the test.
7. For Q08–Q15, no graphing tool, graph image, hints, worked example, or answer feedback is allowed.
8. Ask students to show their reasoning. Do not coach them toward a particular method.
9. Record whether the student used an algebraic, verbal, tabular, or sketch-based strategy.
10. If a student has not learned a prerequisite (for example, completing the square or solving a quadratic equation), record that fact. Do not silently classify a prerequisite gap as a graph-understanding failure.

## 4. Common scoring rubric

Score each item from 0 to 2. Maximum total: 30 points per form.

- **0 — Not demonstrated:** Incorrect, blank, or reasoning does not show the target relationship.
- **1 — Partially demonstrated:** Correct core idea or partial result, but explanation, calculation, or interpretation is incomplete; alternatively, correct answer with no usable reasoning where reasoning is essential.
- **2 — Demonstrated:** Correct result and sufficient reasoning for the target construct. Equivalent valid methods receive full credit.

For each response, also code separately:
- Answer correctness (0/1).
- Relationship/explanation quality (0/1).
- Strategy selection (0/1).
- Support required (none / repeated instruction / content hint / worked example / graph assistance).

These codes are observational tags, not additional points. For items where a single numeric answer is the target, a correct answer with no explanation may receive 2 if the item explicitly tests computation rather than explanation. Item notes below override this default where stated.

## 5. Item specifications

### Q01 — Interpret vertex form (Concept understanding)

**Target:** Interpret y = a(x-h)^2+k and distinguish the roles of a, h, and k.

**Form A:** For y = 2(x-3)^2-5, state the vertex, axis of symmetry, opening direction, and minimum or maximum value.

**Form B:** For y = -0.5(x+2)^2+4, state the vertex, axis of symmetry, opening direction, and minimum or maximum value.

**Expected answer:**
- A: vertex (3,-5); axis x=3; opens upward; minimum value -5.
- B: vertex (-2,4); axis x=-2; opens downward; maximum value 4.

**Expected reasoning:** In vertex form, vertex is (h,k); sign of a determines opening direction; the vertex gives the minimum when a>0 and maximum when a<0.

**Common errors:** Reporting vertex as (-h,k); confusing h with the y-coordinate; saying positive a opens downward; confusing vertex y-coordinate with x-coordinate.

**Scoring:** 2 = all four features correct with parameter interpretation; 1 = vertex and at least one other feature correct, or all answers correct without coherent interpretation; 0 = vertex/roles fundamentally misread.

**Support:** No graph.

### Q02 — Isolate the effect of k (Concept understanding)

**Target:** Understand vertical translation while other parameters remain fixed.

**Form A:** Compare f(x)=(x-1)^2+2 and g(x)=(x-1)^2-3. What changes and what stays the same?

**Form B:** Compare f(x)=-2(x+2)^2+5 and g(x)=-2(x+2)^2-1. What changes and what stays the same?

**Expected answer:**
- A: g is f shifted down 5 units; same shape, opening, axis x=1; vertex changes from (1,2) to (1,-3).
- B: g is f shifted down 6 units; same shape, opening, axis x=-2; vertex changes from (-2,5) to (-2,-1).

**Expected reasoning:** Only the constant outside the squared term changes, so the graph translates vertically by the difference in k.

**Common errors:** Calling it a horizontal shift; claiming width or opening changes; measuring shift from the wrong direction.

**Scoring:** 2 = correct direction and distance plus at least one invariant; 1 = correct direction or invariant but incomplete distance/explanation; 0 = identifies the wrong transformation.

**Support:** No graph.

### Q03 — Compare sign and magnitude of a (Parameter–graph relationship)

**Target:** Relate sign and absolute value of a to opening and width.

**Form A:** Compare f(x)=0.5(x-2)^2+1 and g(x)=-2(x-2)^2+1. State what is the same and what differs in their graphs.

**Form B:** Compare f(x)=-0.5(x+1)^2-2 and g(x)=2(x+1)^2-2. State what is the same and what differs.

**Expected answer:**
- A: same vertex (2,1) and axis x=2; f opens up and is wider than the standard parabola; g opens down and is narrower because |a|=2 is larger.
- B: same vertex (-1,-2) and axis x=-1; f opens down and is wider; g opens up and is narrower.

**Expected reasoning:** The sign of a controls opening direction. For the same vertex form, larger |a| produces a narrower/steeper parabola.

**Common errors:** Saying negative a means wider; treating sign and width as the same property; overlooking unchanged vertex.

**Scoring:** 2 = correctly identifies invariants, opening, and width; 1 = gets opening or width but misses another key relation; 0 = no valid relationship.

**Support:** Static coordinate grid optional; no dynamic graph.

### Q04 — Interpret h as horizontal position (Parameter–graph relationship)

**Target:** Understand the sign inside (x-h) and horizontal translation.

**Form A:** Compare f(x)=(x-4)^2+1 with g(x)=(x+1)^2+1. Describe the translation and the vertices.

**Form B:** Compare f(x)=2(x+3)^2-2 with g(x)=2(x-2)^2-2. Describe the translation and the vertices.

**Expected answer:**
- A: vertex moves from (4,1) to (-1,1), a shift left 5 units.
- B: vertex moves from (-3,-2) to (2,-2), a shift right 5 units.

**Expected reasoning:** Vertex x-coordinate is h; the sign inside parentheses is opposite the vertex x-coordinate.

**Common errors:** Reading (x+1) as h=1; describing a vertical translation; changing the y-coordinate.

**Scoring:** 2 = both vertices and direction/distance correct; 1 = direction or vertices partly correct; 0 = misunderstands horizontal role/sign.

**Support:** Static coordinate grid optional.

### Q05 — Interpret k and preserve graph properties (Parameter–graph relationship)

**Target:** Identify what changes under a vertical translation and what remains invariant.

**Form A:** f(x)=2(x+2)^2+3 and g(x)=2(x+2)^2-1. State the vertex of each graph and list two properties that remain unchanged.

**Form B:** f(x)=-3(x-1)^2-4 and g(x)=-3(x-1)^2+2. State the vertex of each graph and list two properties that remain unchanged.

**Expected answer:**
- A: vertices (-2,3) and (-2,-1); unchanged opening direction, width, and axis x=-2; g is 4 units lower.
- B: vertices (1,-4) and (1,2); unchanged opening direction, width, and axis x=1; g is 6 units higher.

**Expected reasoning:** Same a and h mean same shape and axis; only k changes.

**Common errors:** Claiming axis changes; confusing vertical shift with change in width; incorrect shift distance.

**Scoring:** 2 = vertices and two invariants correct; 1 = vertices correct but invariants incomplete, or correct invariants with one vertex error; 0 = no meaningful interpretation.

**Support:** Static coordinate grid optional.

### Q06 — Predict a vertical shift before seeing it (Graph-change prediction)

**Target:** Predict the result of changing k.

**Form A:** A graph is y=-(x-1)^2+2. Without drawing it, predict the vertex, opening direction, and range after changing the equation to y=-(x-1)^2-1.

**Form B:** A graph is y=2(x+2)^2-3. Predict the vertex, opening direction, and range after changing it to y=2(x+2)^2+1.

**Expected answer:**
- A: vertex changes from (1,2) to (1,-1); opens down; range y≤-1.
- B: vertex changes from (-2,-3) to (-2,1); opens up; range y≥1.

**Expected reasoning:** Only k changes; graph translates vertically, while a and h preserve opening and horizontal position.

**Common errors:** Shifting horizontally; keeping old range boundary; reversing inequality direction.

**Scoring:** 2 = new vertex, opening, and range all correct with valid prediction; 1 = vertex correct but range/opening incomplete; 0 = prediction does not reflect k change.

**Support:** No graph; prediction must be recorded before any graph is shown.

### Q07 — Predict the effect of changing |a| (Graph-change prediction)

**Target:** Predict width/steepness change while preserving vertex and opening.

**Form A:** Compare y=0.5(x+2)^2-3 with y=2(x+2)^2-3. Predict which graph is narrower and whether the vertex or opening direction changes.

**Form B:** Compare y=-0.25(x-1)^2+4 with y=-1(x-1)^2+4. Predict which graph is narrower and whether the vertex or opening direction changes.

**Expected answer:**
- A: second graph is narrower/steeper; both open up; both have vertex (-2,-3).
- B: second graph is narrower/steeper; both open down; both have vertex (1,4).

**Expected reasoning:** Increasing |a| makes the parabola narrower; keeping sign, h, and k unchanged preserves opening and vertex.

**Common errors:** Saying larger a always changes opening; saying vertex moves; assuming larger |a| means wider.

**Scoring:** 2 = width, vertex, and opening all correct; 1 = width correct but misses an invariant; 0 = predicts the opposite width change or moves the vertex.

**Support:** No graph; prediction first.

### Q08 — Read vertex-form properties (Standard application)

**Target:** Apply a known form to identify extrema and axis.

**Form A:** For y=-2(x-3)^2+8, find the vertex, axis of symmetry, maximum value, and range.

**Form B:** For y=3(x+1)^2-4, find the vertex, axis of symmetry, minimum value, and range.

**Expected answer:**
- A: vertex (3,8); axis x=3; maximum 8; range y≤8.
- B: vertex (-1,-4); axis x=-1; minimum -4; range y≥-4.

**Expected reasoning:** Read h and k from vertex form and use sign of a to determine extremum and range.

**Common errors:** Wrong sign for h; range inequality reversed; giving x-coordinate as maximum/minimum value.

**Scoring:** 2 = all requested features correct; 1 = vertex and one other feature correct; 0 = core form misread.

**Support:** No graph or hints.

### Q09 — Evaluate a quadratic function (Standard application)

**Target:** Substitute an input and evaluate accurately.

**Form A:** Given f(x)=(x-2)^2+1, calculate f(4) and show the substitution.

**Form B:** Given g(x)=-2(x+1)^2+6, calculate g(1) and show the substitution.

**Expected answer:**
- A: f(4)=(4-2)^2+1=5.
- B: g(1)=-2(1+1)^2+6=-2.

**Expected reasoning:** Substitute the input for every x, respect parentheses and order of operations.

**Common errors:** Substituting only one occurrence; dropping the square; sign or order-of-operations error.

**Scoring:** 2 = correct result and substitution; 1 = correct setup with arithmetic error; 0 = incorrect substitution strategy.

**Support:** No graph or hints.

### Q10 — Recover a from vertex and point (Near transfer)

**Target:** Use vertex-form structure in a changed direction: infer a parameter from conditions.

**Form A:** A quadratic has vertex (2,-1) and passes through (4,7). Find its equation in vertex form.

**Form B:** A quadratic has vertex (-1,3) and passes through (1,-5). Find its equation in vertex form.

**Expected answer:**
- A: y=a(x-2)^2-1; substitute (4,7): 7=4a-1, so a=2; equation y=2(x-2)^2-1.
- B: y=a(x+1)^2+3; substitute (1,-5): -5=4a+3, so a=-2; equation y=-2(x+1)^2+3.

**Expected reasoning:** Start from known vertex form, substitute the given point, solve for a.

**Common errors:** Incorrect vertex signs; using point coordinates as h and k; failing to substitute both coordinates.

**Scoring:** 2 = correct setup, a, and equation; 1 = correct setup but calculation error or incomplete final equation; 0 = no valid model.

**Support:** No graph or hints.

### Q11 — Convert standard form to vertex form (Near transfer)

**Target:** Transform representation and identify vertex/extremum.

**Form A:** Rewrite y=x^2-6x+5 in vertex form and state the vertex and minimum value.

**Form B:** Rewrite y=2x^2+8x+1 in vertex form and state the vertex and minimum value.

**Expected answer:**
- A: y=(x-3)^2-4; vertex (3,-4); minimum -4.
- B: y=2(x+2)^2-7; vertex (-2,-7); minimum -7.

**Expected reasoning:** Complete the square, preserving the leading coefficient.

**Common errors:** Incorrect completing-square constant; losing the factor 2 in B; sign error in h.

**Scoring:** 2 = correct equivalent vertex form and vertex/minimum; 1 = correct method with arithmetic/algebra slip; 0 = no valid transformation.

**Support:** No graph or hints.

### Q12 — Use roots and sign intervals to solve an inequality (Near transfer)

**Target:** Connect roots, sign intervals, and quadratic inequality.

**Form A:** Solve (x-1)^2-4>0. Show how the critical values divide the number line.

**Form B:** Solve -(x+2)^2+9≥0. Show the critical values and explain the interval.

**Expected answer:**
- A: roots x=-1,3; upward-opening parabola is positive outside roots; solution x<-1 or x>3.
- B: roots x=-5,1; downward-opening parabola is nonnegative between and including roots; solution -5≤x≤1.

**Expected reasoning:** Identify zeros and opening direction, then determine the sign interval. A number-line sign analysis is acceptable; a graph is not required.

**Common errors:** Choosing the interval between roots for A; choosing outside roots for B; mishandling strict vs inclusive inequality.

**Scoring:** 2 = correct roots and interval with valid sign reasoning; 1 = roots correct but interval/endpoint reasoning incomplete; 0 = no valid interval reasoning.

**Support:** No graph, hints, or worked example.

### Q13 — Model a rectangle with fixed perimeter (Far transfer)

**Target:** Build a quadratic model from a geometric context and interpret its maximum with a domain constraint.

**Form A:** A rectangle has perimeter 20 units. Let one side be x. Express its area as a function of x, state the physically valid domain, and find the maximum possible area.

**Form B:** A rectangle has perimeter 28 units. Let one side be x. Express its area as a function of x, state the physically valid domain, and find the maximum possible area.

**Expected answer:**
- A: adjacent side is 10-x; A(x)=x(10-x)=-x^2+10x=-(x-5)^2+25; domain 0<x<10 for a non-degenerate rectangle (or 0≤x≤10 only if degenerate endpoints are explicitly allowed); maximum area 25 at x=5, a 5-by-5 square.
- B: adjacent side is 14-x; A(x)=x(14-x)=-x^2+14x=-(x-7)^2+49; domain 0<x<14 (or closed interval only if degenerate endpoints are allowed); maximum area 49 at x=7, a 7-by-7 square.

**Expected reasoning:** Translate perimeter into the other side, form area as a product, rewrite or interpret the quadratic maximum, and respect the physical domain.

**Common errors:** Using perimeter as one side; forgetting the factor of 2; ignoring the domain; reporting a maximum outside the physical context.

**Scoring:** 2 = correct model, domain, and maximum interpretation; 1 = correct model with incomplete domain or maximum reasoning; 0 = cannot form a valid relationship.

**Support:** No graph, hints, or worked example.

### Q14 — Reconstruct a quadratic from a data table (Far transfer)

**Target:** Translate a table into a quadratic model and interpret its vertex in context.

**Form A:** A moving object's height h (metres) is recorded at equally spaced times t (seconds):

| t | 0 | 1 | 2 |
|---|---:|---:|---:|
| h | 3 | 8 | 11 |

Assuming an exact quadratic model, determine h(t), its maximum height, and the time at which it occurs.

**Form B:** A moving object's height h (metres) is recorded at equally spaced times t (seconds):

| t | 0 | 1 | 2 |
|---|---:|---:|---:|
| h | 2 | 7 | 10 |

Assuming an exact quadratic model, determine h(t), its maximum height, and the time at which it occurs.

**Expected answer:**
- A: second difference is -2, so a=-1; using h(0)=3 and h(1)=8 gives h(t)=-t^2+6t+3=-(t-3)^2+12; model maximum is 12 m at 3 s.
- B: second difference is -2, so a=-1; model h(t)=-t^2+6t+2=-(t-3)^2+11; model maximum is 11 m at 3 s.

**Expected reasoning:** Recognize constant second differences for equally spaced quadratic data, determine coefficients, then interpret the vertex.

**Common errors:** Treating first differences as constant; using the wrong second-difference relation; finding the vertex but not interpreting units.

**Scoring:** 2 = valid quadratic model and correct contextual maximum; 1 = valid model structure with a coefficient or interpretation error; 0 = no valid model.

**Support:** No graph, hints, or worked example.

**Administration note:** State clearly that the three data points are assumed to come from an exact quadratic model. Do not imply that three noisy real-world observations establish a reliable physical law.

### Q15 — Interpret intersections of two models (Far transfer)

**Target:** Connect equality of two functions to intersection points and solve in a model-comparison form.

**Form A:** Two models are f(x)=-(x-1)^2+4 and g(x)=x+3. Find the x-values where the models give the same output. Explain what those values mean.

**Form B:** Two models are f(x)=-(x-2)^2+5 and g(x)=2x+1. Find the x-values where the models give the same output. Explain what those values mean.

**Expected answer:**
- A: set f(x)=g(x): -x^2+2x+3=x+3; -x^2+x=0; x=0 or x=1. These are the x-coordinates where the two models have equal output.
- B: set f(x)=g(x): -x^2+4x+1=2x+1; -x^2+2x=0; x=0 or x=2. These are the x-coordinates where the two models have equal output.

**Expected reasoning:** Equality of outputs corresponds to intersections; solve the resulting quadratic equation and interpret x-values, not y-values.

**Common errors:** Equating x-coordinates incorrectly; solving only one factor; reporting intersection x-values as output values; failing to explain the meaning.

**Scoring:** 2 = correct equation, roots, and interpretation; 1 = correct setup with an algebra error or correct roots without interpretation; 0 = does not connect equality to intersection.

**Support:** No graph, hints, or worked example.

## 6. Operational definitions of near and far transfer

These labels are operational definitions for this test set, not universal definitions.

- **Near transfer (Q10–Q12):** Use the same quadratic-function knowledge in a changed task format or reverse a familiar procedure, while the mathematical structure remains explicit and closely related to the learning unit.
- **Far transfer (Q13–Q15):** Recognize or construct a quadratic relationship in a different representation or context (geometry, data table, comparison of models), rather than simply read parameters from vertex form.

Far-transfer tasks also require prerequisite skills such as perimeter modeling, interpreting a data table, or solving an equation. Record these prerequisites separately so failure is not automatically attributed to graph understanding.

## 7. Form equivalence and order

- Forms A and B are intended as parallel forms by construct and broad cognitive demand.
- They are **not empirically equated**.
- Before using for outcome comparisons, ask a mathematics teacher/reviewer to check both forms for mathematical validity, curriculum alignment, language clarity, and relative difficulty.
- Pilot with a small number of students and inspect completion time, ambiguous wording, item difficulty, and scoring agreement.
- Counterbalance A→B and B→A order where sample size allows.
- If one form is materially easier, revise before interpreting pre/post score changes.

## 8. Recommended data record

One row per student per item:

| Field | Description |
|---|---|
| participant_code | Anonymous participant identifier |
| form | A or B |
| item_id | Q01–Q15 |
| response_text | Student's written response or transcript |
| score_0_2 | Rubric score |
| answer_correct_0_1 | Final answer correctness |
| relationship_explanation_0_1 | Explanation demonstrates target relation |
| strategy_code | Algebra / verbal / table / sketch / other |
| support_level | None / repeated instruction / content hint / worked example / graph |
| error_tags | One or more observed error codes |
| time_seconds | Time spent, if collected |
| reviewer_notes | Ambiguity, prerequisite gap, or unusual reasoning |

Suggested multi-label error tags:
- CONCEPT_ROLE_CONFUSION
- PARAMETER_SIGN_CONFUSION
- HORIZONTAL_VERTICAL_SHIFT_CONFUSION
- WIDTH_MAGNITUDE_CONFUSION
- GRAPH_CHANGE_PREDICTION_ERROR
- REPRESENTATION_MAPPING_ERROR
- CONDITION_EXTRACTION_ERROR
- STRATEGY_SELECTION_ERROR
- ALGEBRAIC_EXECUTION_ERROR
- DOMAIN_CONTEXT_ERROR
- TRANSFER_RECOGNITION_ERROR
- EXPLANATION_INCOMPLETE
- PREREQUISITE_GAP

## 9. Analysis guidance

For each item and student, report score distribution (0/1/2), answer correctness, explanation quality, common error tags, and support required.

For each construct, report item-level patterns and student-level profiles. Do not interpret the average of Q13–Q15 as a stable individual trait. With an exploratory sample of approximately 15 students, emphasize observed patterns, examples of reasoning, and uncertainty rather than statistical significance or population estimates.

For pre/post analysis:
- compare matched construct-level performance, not only total score;
- report individual change and group descriptive summaries;
- separate improvement in graph-related explanation from improvement on graph-free transfer;
- if using dynamic vs static groups, avoid causal claims unless assignment, sample size, and implementation support them;
- delayed retention is a separate outcome, not a substitute for immediate transfer.

## 10. Review checklist before student use

- [ ] Mathematics teacher has reviewed all 30 form items.
- [ ] Forms A and B have been checked for comparable difficulty.
- [ ] Language has been checked for age and curriculum appropriateness.
- [ ] Scoring examples have been agreed by at least two reviewers.
- [ ] Test administrator script and timing are fixed.
- [ ] Participant consent and, where required, guardian permission are in place.
- [ ] Student responses will be anonymized.
- [ ] No answer feedback is given during assessment.
- [ ] Graph-free transfer conditions are enforced for Q08–Q15.

## 11. Current limitations

- This test set is a draft and has not been piloted.
- Forms A and B are designed to be parallel but have not been statistically equated.
- Far-transfer items involve additional prerequisite demands and should be interpreted with caution.
- The assessment covers one narrow quadratic-function unit; it cannot support claims about general mathematics transfer.
- The test set alone cannot establish that dynamic graphs caused any observed improvement.
