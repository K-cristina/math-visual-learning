# Northstar Product Definition v0.2

- Status: Approved — current product direction baseline; value proposition and learning hypotheses remain subject to validation
- Stage: Problem discovery and bounded MVP validation
- Working name: Northstar
- Last updated: 2026-12-11
- Supersedes as the current framing: `product/product-definition-v0.1.md` (retained as historical discovery draft)

## 1. Product definition

Northstar is an AI-assisted mathematical thinking tool for high-school learners. Students bring a math problem they got wrong or could not solve. Northstar interprets the problem's mathematical structure, develops valid solution paths, explains and compares the reasoning behind those paths, and helps the student verify understanding through independent work on a related problem.

**Value proposition**

Help students move from "I can see the answer" to "I understand why this method works, when to use it, and how to solve a new problem independently."

The product is not defined as a graph-manipulation tool, a generic answer generator, or a fixed taxonomy of student abilities. Visual and dynamic representations, including number-shape connections, are methods selected when they clarify the mathematics.

This is a product hypothesis, not a validated value proposition.

## 2. Target user and entry context

Initial target context:
- High-school students working on curriculum mathematics.
- A student has a wrong answer, cannot complete a problem, or wants to understand another way to solve it.
- The student submits a problem, ideally with their own answer and working.

The first research cohort may remain Grade 10 (高一) because the available real-test evidence concerns that cohort. This is a research-scope choice, not a permanent product age or grade restriction.

## 3. User problem

The problem to investigate is broader than difficulty reading a graph:

Students may be able to reproduce a demonstrated procedure but struggle to identify the mathematical structure of a problem, select an appropriate strategy, connect representations, explain why a method works, or adapt the reasoning when conditions and surface context change.

The project has preliminary descriptive evidence from 500 Grade 10 students across 10 schools. Reported results include 31% pass rate on far-transfer tasks and 54% on parameter–graph tasks. These results describe the tested cohort only. Sample composition, task denominators, scoring, and difficulty coding still require verification. They do not establish causes or prove that a particular product intervention will help.

## 4. Core product workflow

1. **Problem input** — Student submits the problem as text or image. They may also provide their answer, working, and a description of where they got stuck.
2. **Problem understanding** — Extract mathematical objects, givens, goals, constraints, and conditions. Make uncertainty visible and ask for clarification when the problem cannot be reliably interpreted.
3. **Mathematical structure analysis** — Identify relevant relationships, properties, assumptions, constraints, and possible solution entry points.
4. **Solution-path construction** — Generate one or more mathematically valid and applicable approaches. Candidate methods may include algebraic reasoning, number-shape connections, geometric construction, case analysis, equivalence transformation, or specialization. Select methods according to the problem; do not force a fixed number of solutions.
5. **Explanation and comparison** — Explain why each method works, its mathematical justification and conditions, key steps, limitations, and what insight it reveals. Compare methods only where comparison adds learning value.
6. **Understanding check** — Ask the student to explain a key step, predict the effect of changing a condition, or complete a missing reasoning step.
7. **Independent transfer** — Present a reviewed related problem with appropriate support removed. Evaluate whether the student can independently recognize and apply the underlying reasoning.

This is the Northstar vision workflow. It is not a requirement to build every stage in the first MVP.

## 5. Input contract and diagnostic limits

### Required input
- The problem statement, supplied as text or an image.

### Optional, high-value inputs
- Student's final answer.
- Student's written or photographed working.
- The step where the student became uncertain.
- Student's own explanation of their thinking.

**Diagnostic boundary:** With only the problem statement, Northstar can analyze the problem and propose solution paths. It cannot reliably claim to know why a particular student got it wrong. Student-specific error diagnosis requires evidence from the student's answer or working and should be expressed with uncertainty until validated.

## 6. Output contract

A useful response should contain, as applicable:

- Problem interpretation: givens, goal, constraints, and any uncertain reading.
- Mathematical structure: relevant objects, relationships, conditions, and properties.
- Solution path or paths: ordered reasoning steps and mathematical justifications.
- Method comparison: applicability, efficiency, key insight, and common failure points.
- Visual representation: graph, geometric diagram, or dynamic change only when it clarifies a mathematical relationship.
- Error analysis: tied to observable student work, not inferred from the problem alone.
- Understanding check: a focused question or a related problem that tests reasoning rather than answer copying.

Correctness and applicability take priority over the number of solution paths. Do not fabricate an alternative method merely to satisfy a multi-solution expectation.

## 7. Product structure

### Student-facing primary structure
Organize the experience around the student's problem-solving journey:
- submitted problem;
- interpreted mathematical structure;
- solution path(s);
- explanation and comparison;
- visual reasoning where useful;
- understanding and transfer check.

### Internal supporting models
- Mathematical concept and prerequisite index.
- Representation mapping (symbolic, graphical, geometric, verbal, tabular).
- Solution-step and reasoning representation.
- Error and difficulty evidence model.
- Solution correctness and applicability checks.
- Visualization selection and generation.

Difficulty categories are diagnostic evidence and internal support, not the primary student navigation or product identity.

Grade, textbook, chapter, curriculum, and prerequisite relationships are content metadata. They support retrieval and curriculum alignment; they do not define the primary reasoning structure.

## 8. Role of number-shape connections and visualization

Number-shape connections are an important candidate capability, not a mandatory treatment for every problem.

Use a visual or dynamic representation when it:
- exposes a relationship that is difficult to see symbolically;
- makes the effect of changing a parameter or condition observable;
- connects symbolic, graphical, geometric, or verbal representations;
- supports a prediction or explanation that can later be completed without the visual aid.

Do not use animation as decoration or assume interaction itself demonstrates understanding. The student should predict, explain, and then solve independently where appropriate.

## 9. Bounded validation scope

### Current validation question

For a selected family of quadratic-function mistakes, does a reviewed explanation that makes mathematical structure explicit, presents applicable solution path(s), compares methods where useful, and uses a graph when it adds explanatory value improve student understanding and independent performance on related problems compared with a single conventional worked solution?

### Initial validation unit
- Quadratic-function problems, using the existing reviewed 30-item test-set draft as candidate material.
- Focus on problems where algebraic and graphical reasoning can both be meaningfully examined.
- Use manually authored and independently reviewed solution paths and assessment items.
- Include student problem input and, where available, student answer/working.
- Test a small, controlled experience before building a general platform.

### Suggested comparison
Where feasible, compare:
- **Condition A:** one conventional worked solution.
- **Condition B:** explicit mathematical-structure explanation plus one or more validated solution paths, with visual representation only where relevant.

Keep instructional content, time, and assessment difficulty as comparable as possible. If the experiment is too small for a credible comparison, treat it as formative usability and learning research rather than causal evidence.

### Outcomes
Primary:
- Independent performance on a reviewed related problem without worked solution, hints, or visual assistance.

Secondary:
- Accuracy of mathematical interpretation.
- Quality of the student's explanation of the key relationship.
- Ability to select or justify a suitable strategy.
- Ability to compare or transfer solution methods.
- Support and hint dependence.
- Delayed retention where feasible.

### Exclude from the current validation
- Full curriculum coverage.
- General-purpose AI tutor or autonomous adaptive learning.
- Automatic unrestricted question or solution generation without verification.
- Accounts, subscriptions, social features, gamification, and growth systems.
- Persistent student ability labels or high-confidence personalized diagnosis.
- Mandatory dynamic visualization for every question.

## 10. Key hypotheses to validate

- H1: Students have recurring difficulty understanding mathematical structure and selecting reasoning strategies, not merely obtaining final answers.
- H2: Explicitly explaining the mathematical structure improves understanding beyond showing procedural steps alone.
- H3: Comparing genuinely different, valid solution paths helps students recognize when and why a method applies.
- H4: Number-shape connections improve understanding for selected problem structures beyond a non-visual explanation.
- H5: A focused understanding check and unsupported related problem provide a meaningful signal of independent learning.

These hypotheses are separate. Evidence for one does not automatically validate the others.

## 11. Risks and controls

| Risk | Control |
|---|---|
| Misread or incomplete problem image | Show interpreted conditions; ask for confirmation when uncertain |
| Plausible but invalid solution path | Independent mathematical review and explicit condition checks |
| Superficial multi-solution generation | Require distinct reasoning and a clear learning benefit |
| Incorrect student-specific diagnosis | Require student work; distinguish evidence from hypotheses |
| Visualization becomes the product by default | Use it only when it explains a relevant relationship |
| Student reads without understanding | Include prediction, explanation, and unsupported transfer |
| Small pilot overinterpreted | Report item- and student-level patterns; avoid causal claims without adequate design |

## 12. Decision status and exit criteria

Northstar's product framing is approved as the current baseline. Its value proposition and learning hypotheses remain unvalidated. Do not approve full product development based on a working demo or AI-generated solutions alone.

Proceed to a broader MVP only when research demonstrates:
- a recurring, meaningful student problem in the selected context;
- reliable mathematical interpretation and solution correctness;
- evidence that the explanation experience improves understanding or independent performance;
- a clear account of when visual reasoning adds value over non-visual explanation;
- a feasible quality-control process for generated solution paths.

If the evidence points to a different primary problem, revise the product framing rather than preserving the current design by inertia.


## 13. Explanation design principles: make mathematical thinking visible

A Northstar explanation is not merely a sequence of correct operations. It should help the learner understand the motivation for a step, the evidence for choosing a method, the branches that could fail, and how to test their own reasoning.

### 13.1 Explain why a step is chosen

For each important strategic step, explain:
- what feature or structure in the problem was noticed;
- what goal the step is intended to achieve;
- why this operation or method is a reasonable choice;
- what alternatives were considered, where useful;
- what assumptions or domain conditions must be checked.

Do not merely name a technique or show the algebraic manipulation. Make the connection between problem cues and method choice explicit.

### 13.2 Expose likely error branches and counterexamples

Where a misconception is plausible and instructionally relevant, show the tempting but invalid inference, identify the missing condition, and use a counterexample or sign/domain check to explain why it fails.

Examples include:
- confusing a necessary condition with a sufficient condition;
- dividing by an expression that may be zero without checking that case;
- overlooking how a substitution or transformation changes the domain;
- assuming every stationary point is an extremum;
- squaring or taking roots without preserving sign and equivalence conditions.

Do not list every imaginable error. Select branches grounded in the student's observed work or common, verified misconceptions relevant to the item.

### 13.3 Preserve space for learner generation

Use progressive disclosure rather than automatically revealing a complete solution. At meaningful decision points, invite the learner to predict a next step, choose a method, justify an operation, or test a condition. Use the response to identify the current gap and provide targeted feedback, then return the reasoning task to the learner.

The learner should have an opportunity to attempt, expose a gap, receive a targeted explanation, revise, and independently apply the idea.

### 13.4 Explanation quality standard

An explanation should be evaluated on at least three dimensions:
1. **Strategic transparency:** does it explain why the method or step was selected?
2. **Error-model correction:** does it address relevant invalid branches, missing assumptions, or counterexamples?
3. **Learner agency:** does it create a meaningful opportunity for the student to generate and check reasoning?

A polished complete solution that lacks these qualities may be mathematically correct but is not automatically a high-quality learning explanation.


## 14. Educational purpose: achievement through transferable mathematical thinking

Northstar's educational purpose has three levels:

1. **Near-term outcome — improve high-school mathematics performance.** Help students understand curriculum concepts, reduce recurring errors, choose appropriate methods, and solve assessment problems more reliably.
2. **Core educational objective — develop transferable mathematical thinking.** Train ways of noticing, representing, analyzing, reasoning about, and checking problems that can be reused across different mathematical topics and unfamiliar tasks.
3. **Long-term value — independent problem solving.** Help learners approach problems they have not seen before, including problems outside the specific topic or item format used during practice.

High-school mathematics is the initial training environment and a concrete way to measure progress. It is not the boundary of the thinking capabilities Northstar aims to develop.

### Transferable thinking capabilities (working model)

These are candidate capabilities to observe and validate, not a claim that all mathematical thinking can be reduced to a fixed universal taxonomy:
- **Structure noticing:** identify important information, constraints, patterns, and relationships.
- **Representation and translation:** move between words, symbols, diagrams, graphs, tables, and concrete models.
- **Decomposition and abstraction:** separate a complex problem into useful parts and identify what is essential versus incidental.
- **Strategy generation and selection:** propose possible approaches and choose one based on the problem's structure and goal.
- **Logical reasoning:** make valid inferences, justify transformations, and distinguish assumptions from conclusions.
- **Condition and boundary checking:** track domains, equality conditions, exceptional cases, and the limits of a method.
- **Error analysis and counterexample use:** test claims, identify invalid branches, and revise a hypothesis when it fails.
- **Verification and generalization:** check results through alternative reasoning or special cases, then identify what can be reused in a new context.

These capabilities are not tied one-to-one to a school grade or a single knowledge point. Their expression depends on mathematical content and prior knowledge. Transfer therefore needs to be tested across different topics, representations, and surface contexts rather than assumed from success on a similar exercise.

### Outcome measurement

Measure both:
- **Curriculum performance:** correctness, completion, error reduction, and performance on curriculum-aligned problems.
- **Thinking and transfer:** quality of strategy choice and justification, handling of conditions and counterexamples, explanation of why a step is valid, and independent performance on structurally related but unfamiliar problems.

Do not treat a single test score or one successful transfer item as proof of a general-purpose thinking ability. Use repeated evidence across items and contexts.
