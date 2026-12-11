# DR-002 — Difficulty-Led Product Structure

- Date: 2026-12-11
- Status: Provisional product-structure principle for discovery
- Decision owner: Project owner
- Related documents:
  - `decisions/DR-001-initial-product-direction.md`
  - `tasks/TASK-002-discovery-validation-spec.md`
  - `research/real-test-results-initial-analysis-n500.md`

## Context

The project has a real-test summary covering 500 Grade 10 (高一) students from 10 schools. The current data suggests different levels of difficulty across concept understanding, parameter–graph relationships, graph-change prediction, standard application, near transfer, and far transfer. The detailed sample structure and statistical denominators still require verification.

The project owner clarified that mathematical thinking and problem-solving are progressive processes that should not be divided by student grade. Grade level is useful for locating curriculum content and prerequisite knowledge, but should not define the primary product structure.

## Decision

Adopt the following provisional separation:

1. **Student diagnosis and primary product structure are organized by problem-solving difficulty and mathematical reasoning progression**, not by grade.
2. **Knowledge content is organized and tagged by curriculum knowledge point**, including grade, textbook chapter/version, prerequisites, and teaching applicability.
3. A student may encounter the same reasoning difficulty across knowledge points from different grades.
4. A knowledge point may involve multiple types of problem-solving difficulty.
5. The product should diagnose the student's current obstacle, retain a primary obstacle plus secondary observations, and connect the diagnosis to relevant knowledge points and prerequisites.
6. Grade is metadata for content mapping and curriculum adaptation, not the primary student segmentation or navigation axis.

## Working reasoning progression

The following is a research framework to validate, not a finalized universal cognitive model:

1. Concept understanding
2. Recognition of mathematical relationships and conditions
3. Translation between representations (symbolic, graphical, geometric, verbal)
4. Strategy selection and reasoning
5. Standard problem application
6. Near transfer
7. Far transfer / multi-concept transfer

The diagnostic flow may begin with standard problems and progressively test near and far transfer. If a student fails a standard problem, investigate concept understanding, representation understanding, and solution procedures before attributing the failure to transfer.

## Product implications

- The primary navigation should expose problem-solving abilities or difficulty patterns rather than grade-based course shelves.
- Knowledge points should remain searchable and filterable by grade, curriculum, textbook, and prerequisite relationships.
- Diagnostic evidence should include the item, the student's reasoning or work, the failure step, the primary obstacle, and secondary observations.
- The system should not assume that one student has one permanent ability level; diagnosis is contextual to the task and knowledge point.
- Dynamic graph interaction remains a candidate intervention, not a default treatment for every difficulty.
- Do not build a full adaptive learning system or curriculum-wide graph until the difficulty model and intervention value are validated.

## Evidence and limitations

- The reported test sample consists of 500 Grade 10 students from 10 schools.
- Reported task-level pass rates and difficulty shares are recorded in the linked research note.
- School-level sample sizes, regions, recruitment, curriculum progress, task denominators, and obstacle coding rules remain to be verified.
- These descriptive data do not establish that graph interaction causes improvement or that the same difficulty distribution applies to all students.

## Revisit conditions

Revisit this decision if:
- student work shows that the proposed reasoning progression does not explain observed failure patterns;
- teachers identify important prerequisite or curriculum dependencies missing from the model;
- a difficulty-led navigation structure prevents students from locating relevant content;
- empirical validation suggests a different organization better supports independent problem solving.
