# DR-002 — Difficulty-Led Product Structure

- Date: 2026-12-11
- Status: Partially superseded by DR-003. Retained as an internal diagnostic and content-model principle; its student-facing difficulty-led navigation proposal is no longer current.
- Decision owner: Project owner
- Related documents:
  - `decisions/DR-001-initial-product-direction.md`
  - `decisions/DR-003-northstar-mistake-first-reasoning-centered.md`
  - `product/product-definition-northstar-v0.2.md`
  - `tasks/TASK-002-discovery-validation-spec.md`
  - `research/real-test-results-initial-analysis-n500.md`

## Context

The project has a real-test summary covering 500 Grade 10 (高一) students from 10 schools. The current data suggests different levels of difficulty across concept understanding, parameter–graph relationships, graph-change prediction, standard application, near transfer, and far transfer. The detailed sample structure and statistical denominators still require verification.

The project owner clarified that mathematical thinking and problem-solving are progressive processes that should not be divided by student grade. Grade level is useful for locating curriculum content and prerequisite knowledge, but should not define the primary product structure.

A subsequent product clarification established that Northstar starts from a student's wrong or unsolved problem and centers on mathematical structure, valid solution paths, explanation, and independent understanding checks. See DR-003.

## Original provisional decision

The original proposal was:

1. Student diagnosis and primary product structure are organized by problem-solving difficulty and mathematical reasoning progression, not by grade.
2. Knowledge content is organized and tagged by curriculum knowledge point, including grade, textbook chapter/version, prerequisites, and teaching applicability.
3. A student may encounter the same reasoning difficulty across knowledge points from different grades.
4. A knowledge point may involve multiple types of problem-solving difficulty.
5. The product may diagnose the student's current obstacle, retain a primary obstacle plus secondary observations, and connect the diagnosis to relevant knowledge points and prerequisites.
6. Grade is metadata for content mapping and curriculum adaptation, not the primary student segmentation or navigation axis.

## Current interpretation after DR-003

The following principles remain useful:
- Reasoning difficulties can occur across knowledge points and grades.
- Knowledge points should be searchable and filterable by grade, curriculum, textbook, and prerequisite relationships.
- Diagnostic evidence should include the item, the student's reasoning or work, and the observed failure step.
- A student should not be assigned a permanent ability level; diagnosis is contextual to the task and knowledge point.
- Difficulty categories should be treated as internal diagnostic evidence and validated against student work.

The following original proposal is superseded:
- The primary student-facing navigation should expose problem-solving abilities or difficulty patterns.
- The difficulty taxonomy should define the main product structure.

Northstar's current student-facing structure instead follows the mistake-to-reasoning workflow: submitted problem → problem understanding → mathematical structure → solution path(s) → explanation and comparison → understanding check → independent transfer.

## Working reasoning progression

The following remains a research framework to validate, not a finalized universal cognitive model:

1. Concept understanding
2. Recognition of mathematical relationships and conditions
3. Translation between representations (symbolic, graphical, geometric, verbal)
4. Strategy selection and reasoning
5. Standard problem application
6. Near transfer
7. Far transfer / multi-concept transfer

Use these dimensions to analyze observed student work, not as a mandatory linear curriculum or student-facing navigation.

## Evidence and limitations

- The reported test sample consists of 500 Grade 10 students from 10 schools.
- Reported task-level pass rates and difficulty shares are recorded in the linked research note.
- School-level sample sizes, regions, recruitment, curriculum progress, task denominators, and obstacle coding rules remain to be verified.
- These descriptive data do not establish that graph interaction causes improvement or that the same difficulty distribution applies to all students.

## Revisit conditions

Revisit the retained internal model if:
- student work shows that the proposed reasoning dimensions do not explain observed failure patterns;
- teachers identify important prerequisite or curriculum dependencies missing from the model;
- diagnostic labels are unreliable or fail to lead to useful explanations or learning interventions;
- empirical validation suggests a different organization better supports independent problem solving.
