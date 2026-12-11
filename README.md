# Northstar — Math Visual Learning

Northstar is an AI-assisted mathematical reasoning and explanation tool for high-school learners, built on a long-term knowledge foundation spanning junior-high and senior-high mathematics.

## Current project stage

**Stage 2 — Curriculum & Knowledge Architecture**

The project is defining a national-curriculum-aligned, textbook-independent mathematical knowledge model. The long-term coverage decision does not mean that all topics are approved for the first release.

## Current approved decisions

- **DR-003:** Mistake-first, reasoning-centered product direction.
- **DR-004:** V1 is a one-way mathematical reasoning instruction experience. Student response collection, adaptive tutoring, and student profiles are not V1 requirements.
- **DR-005:** Long-term coverage spans junior-high and senior-high mathematics; senior-high students are the primary users; the mainland China national curriculum standards are the baseline; knowledge is organized in a unified textbook-independent graph with textbook mappings.

The current `product/northstar-v1-scope.md` sets quadratic functions as the initial V1 topic boundary. DR-005 does not expand that release boundary.

## Repository structure

```
math-visual-learning/
├── README.md
├── AGENTS.md
├── brief/
├── decisions/
├── product/
├── curriculum/
│   ├── sources/
│   └── requirements-extraction-log.md
├── research/
├── specifications/
├── tasks/
├── technical/
└── evaluations/
```

## Active work

- `NORTHSTAR-001`: Verify official curriculum sources and create a traceable requirements extraction index.
- `NORTHSTAR-002`: Build the junior-high/senior-high curriculum coverage matrix.
- `NORTHSTAR-003`: Define the canonical knowledge graph schema.
- `NORTHSTAR-004`: Define prerequisite and cross-topic relationship semantics.
- `NORTHSTAR-005`: Validate the schema using representative mathematical domains.
- `NORTHSTAR-006`: Specify mathematical capability and engine boundaries.
- `NORTHSTAR-007`: Produce a separately approved MVP scope and release gate.

## Working principles

- Read the relevant decision records and task contracts before work.
- Separate facts, assumptions, decisions, and analyst interpretations.
- Preserve official source traceability.
- Keep curriculum requirements, mathematical knowledge, textbook sequence, and release scope distinct.
- Do not claim a task or test is complete without evidence.
- Do not expand V1 beyond its approved boundary without a separate decision.
