# Northstar — Math Visual Learning

Northstar is an AI-assisted mathematical reasoning and explanation tool for high-school learners, built on a long-term knowledge foundation spanning junior-high and senior-high mathematics.

## Current project stage

**Stage 3 — Interactive MVP prototype and validation**

The project is building and validating the first interactive quadratic-function reasoning experience. The long-term curriculum and knowledge architecture remains a supporting foundation, not a prerequisite for testing the core user experience.

## Current approved decisions

- **DR-003:** Mistake-first, reasoning-centered product direction.
- **DR-004:** V1 is a one-way mathematical reasoning instruction experience. Student response collection, adaptive tutoring, and student profiles are not V1 requirements.
- **DR-005:** Long-term coverage spans junior-high and senior-high mathematics; senior-high students are the primary users; the mainland China national curriculum standards are the baseline; knowledge is organized in a unified textbook-independent graph with textbook mappings.

**DR-006 (approved 2026-12-12) supersedes the quadratic-functions-only V1 topic boundary:** V1 targets Grade 10 students and covers junior-high prerequisite mathematics through Grade 10 mathematics. Quadratic functions remain a technical validation module. The one-way explanation experience and V1 non-goals remain in force. Expanded coverage is a scope decision, not a claim that implementation is complete.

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
├── product-support/
└── evaluations/
```

## Active work

- `NORTHSTAR-MVP-001`: Build and validate the first interactive quadratic-function reasoning prototype.
- Curriculum and knowledge-architecture work continues as supporting foundation and must not block the first user-facing validation.

## Working principles

- Read the relevant decision records and task contracts before work.
- Separate facts, assumptions, decisions, and analyst interpretations.
- Preserve official source traceability.
- Keep curriculum requirements, mathematical knowledge, textbook sequence, and release scope distinct.
- Do not claim a task or test is complete without evidence.
- Do not expand V1 beyond its approved boundary without a separate decision.


## Northstar MVP-001 prototype

The first interactive quadratic-function prototype is being developed on the `northstar-mvp-001/interactive-quadratic-prototype` branch. It now includes a local text-reasoning API behind a provider-neutral interface.

Local commands:

```bash
npm install
npm run dev:server  # terminal 1
npm run dev         # terminal 2
npm test
npm run build
```

The current text slice accepts a Chinese problem containing one explicit `y = ...` or `f(x) = ...` quadratic function. The server returns a typed interpretation, structure, strategy, reasoning steps, deterministic calculations, and graph geometry. It does not yet support word-problem modeling, image input, inequalities, multiple functions, or a model-backed provider.
