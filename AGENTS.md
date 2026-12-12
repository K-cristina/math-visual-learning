# AGENTS.md

## 1. Project Overview

Project: Northstar — Math Visual Learning

Goal:
Build an AI-assisted mathematical reasoning and explanation tool for high-school learners, grounded in a long-term curriculum knowledge model spanning junior-high and senior-high mathematics.

Current Stage:
Stage 3 — Interactive MVP prototype and validation.

Approved product decisions:
- DR-003: Mistake-first, reasoning-centered product direction.
- DR-004: V1 is a one-way mathematical reasoning instruction tool.
- DR-005: Long-term junior-high and senior-high curriculum coverage, senior-high primary users, mainland China national curriculum baseline, and a textbook-independent canonical knowledge graph.

Important release boundary:
The current V1 scope document sets quadratic functions as the initial V1 topic boundary. Do not infer that DR-005 approves full curriculum implementation or expands V1.

## 2. Working Rules

- Read relevant project documents and decision records before working.
- Follow the current project stage and task contract.
- Do not invent requirements or curriculum mappings.
- Separate official source facts, analyst interpretations, assumptions, and approved decisions.
- Preserve exact source references for curriculum requirements.
- Keep canonical mathematical knowledge separate from curriculum and textbook mappings.
- Keep mathematical dependency separate from textbook/teaching sequence.
- Keep mathematical logic independent from visualization.
- Do not force visualizations or multiple solution paths.
- Never claim a test, review, or task passed without evidence.
- Report incomplete work honestly.
- Prefer the smallest end-to-end user-facing slice that shortens the distance from product problem to validated user value.
- Treat `product-support/` workstreams as parallel support; do not block the MVP on full curriculum or knowledge-graph completion unless a specific feature requires it.\n- Prefer the smallest end-to-end user-facing slice that shortens the distance from product problem to validated user value.\n- Treat `product-support/` workstreams as parallel support; do not block the MVP on full curriculum or knowledge-graph completion unless a specific feature requires it.

## 3. Task Contract

Every task must have:
- Task ID
- Objective
- Inputs
- Scope and non-goals
- Constraints
- Expected outputs
- Dependencies
- Acceptance criteria
- Status and evidence

## 4. Development Rules

- Prefer the simplest working implementation.
- Keep mathematical logic independent from visualization.
- Use typed interfaces where appropriate.
- Add tests for mathematical correctness.
- Avoid unnecessary dependencies.
- Document important architectural decisions.
- Do not select infrastructure before the data model and capability requirements are understood.

## 5. Curriculum and Knowledge Rules

- Use the approved national curriculum standards as the baseline and verify source currency.
- Record standard title, edition, issuing authority, date, official URL, and section/page references.
- Do not treat textbook chapter order as the canonical knowledge taxonomy.
- Do not conflate curriculum requirements, knowledge points, problem structures, and solution strategies.
- Mark inferred knowledge groupings and prerequisite edges as hypotheses until reviewed.
- Version mappings when standards or textbooks change; preserve historical records.

## 6. Quality Rules

Before submitting work:
1. Run relevant tests or validation checks.
2. Inspect modified files.
3. Check regression and scope risks.
4. Report actual results and evidence.
5. List unresolved issues.
6. Keep unreviewed mathematical content labeled as draft.

## 7. Permission Rules

- Never delete major project components without approval.
- Never modify production data.
- Never commit secrets or private student-level data.
- Ask before making breaking API changes.
- Do not deploy without human approval.
- Do not change approved product scope without a recorded decision.
