# Northstar Curriculum Domain Taxonomy — Draft

- Version: 0.1-draft
- Date: 2026-12-12
- Status: Draft — curriculum organization only; not a canonical knowledge graph taxonomy
- Task: NORTHSTAR-002
- Decision baseline: DR-005
- Related matrix: [Curriculum Coverage Matrix](./curriculum-coverage-matrix.md)

## 1. Purpose and boundary

This document proposes a stable, textbook-independent curriculum navigation taxonomy for organizing the national junior-high and senior-high standards.

It is not a canonical mathematical knowledge graph, an approved atomic knowledge-point catalogue, a prerequisite/dependency graph, a teaching sequence, or a V1 implementation plan. It groups official curriculum content areas for navigation and coverage review. Candidate mathematical modules remain interpretations in the NORTHSTAR-001 extraction log and coverage matrix. Canonical entities, stable IDs, definitions, relation semantics, and atomicity rules belong to NORTHSTAR-003 and NORTHSTAR-004.

## 2. Taxonomy design principles

1. Source-first: retain official standard domain/topic names and requirement IDs.
2. Stage-aware: junior-high fourth-stage content and senior-high course types remain distinct.
3. Course-aware: senior-high compulsory, selective compulsory, and elective A–E must never collapse into one undifferentiated category.
4. Textbook-independent: textbook chapters may map to this taxonomy but do not define it.
5. Layer separation: curriculum domains, candidate mathematical modules, outcomes, processes, assessment guidance, and textbook mappings are separate layers.
6. No false precision: do not assign individual junior-high grades or senior-high grades unless supported by official sources.
7. No inferred prerequisite edges: curriculum continuity is recorded as hypotheses pending relation semantics and mathematical review.
8. Versioned: changes in standards or taxonomy are recorded as new versions, not silent overwrites.

## 3. Top-level curriculum taxonomy

| Taxonomy ID | Stage | Official content area / layer | Included requirement IDs | Notes |
|---|---|---|---|---|
| JH-NA | Junior high | Number and algebra | JH-NA-01 to JH-NA-09 | Fourth stage, grades 7–9 |
| JH-GEO | Junior high | Figures and geometry | JH-GEO-01 to JH-GEO-13 | Figure properties, transformations, coordinates |
| JH-SP | Junior high | Statistics and probability | JH-SP-01 to JH-SP-02 | Keep statistics and probability subtopics distinct |
| JH-IP | Junior high | Integrated and practice | JH-IP-01 | Cross-domain process layer, not a mathematical content node |
| JH-AQ | Junior high | Academic quality | JH-AQ-01 to JH-AQ-02 | Outcome/competency layer, not content taxonomy |
| SH-C | Senior high | Compulsory course | SH-C-01 to SH-C-14 | Common foundation |
| SH-SC | Senior high | Selective compulsory course | SH-SC-01 to SH-SC-08 | Selected academic pathway |
| SH-E | Senior high | Elective course categories A–E | SH-E-01 to SH-E-05 | School-selected/student-chosen, not universal compulsory |
| SH-AQ | Senior high | Academic quality | SH-AQ-01 to SH-AQ-03 | Outcome/assessment layer |
| SH-IMP | Senior high | Implementation guidance | SH-IMP-01 to SH-IMP-04 | Teaching, assessment, textbook, local implementation layers |

## 4. Domain-level navigation draft

### 4.1 Junior high

| Domain | Topic families | Requirement IDs | Taxonomy status |
|---|---|---|---|
| Number and algebra | Number systems; expressions and operations; equations; inequalities; functions and representations | JH-NA-01 to JH-NA-09 | Source-aligned curriculum grouping |
| Figures and geometry | Basic figures; line/angle relations; triangles; quadrilaterals; circles; proof; transformations; projections; coordinates | JH-GEO-01 to JH-GEO-13 | Source-aligned curriculum grouping |
| Statistics and probability | Data collection/analysis; statistical summaries; quartiles/box plots; random events/probability | JH-SP-01 to JH-SP-02 | Source-aligned curriculum grouping |
| Integrated and practice | Modeling; inquiry; thematic/project activities | JH-IP-01 | Process layer |
| Academic quality | Fourth-stage competency and achievement descriptions | JH-AQ-01 to JH-AQ-02 | Outcome layer |

### 4.2 Senior high

| Course layer | Topic families | Requirement IDs | Taxonomy status |
|---|---|---|---|
| Compulsory | Sets and logic; equality/inequality; functions; elementary function families; trigonometry; function applications; vectors; complex numbers; solid geometry; probability; statistics; modeling | SH-C-01 to SH-C-14 | Official compulsory-course layer |
| Selective compulsory | Sequences; derivatives; spatial vectors/solid geometry; analytic geometry; counting; probability; statistics; modeling | SH-SC-01 to SH-SC-08 | Official selective-compulsory layer |
| Elective A | Calculus; spatial vectors/algebra; probability/statistics | SH-E-01 | School/student choice |
| Elective B | Calculus; spatial vectors/algebra; applied statistics; models | SH-E-02 | School/student choice |
| Elective C | Logic; mathematical models; social survey/data analysis | SH-E-03 | School/student choice |
| Elective D | Mathematics in aesthetics, music, visual arts and sports | SH-E-04 | School/student choice |
| Elective E | School-developed extensions; everyday mathematics; university preparation | SH-E-05 | Provider-specific mapping required |
| Academic quality | Core competencies and achievement levels | SH-AQ-01 to SH-AQ-03 | Outcome/assessment layer |
| Implementation guidance | Teaching/evaluation; examinations; textbooks; local/school implementation | SH-IMP-01 to SH-IMP-04 | Implementation/mapping layer |

## 5. Candidate mathematical module types

The following types are inherited from NORTHSTAR-001 v0.4 for interpreting candidate modules. They are not a declaration of graph entity schema.

- domain: broad mathematical content area.
- concept: mathematical object or idea.
- definition: formal definition or criterion.
- property: characteristic, invariant, relation, or behavior.
- theorem: proved mathematical statement.
- formula: computational or symbolic identity/rule.
- method: reusable mathematical procedure or proof technique.
- representation: verbal, symbolic, numerical, tabular, graphical, or geometric form.
- problem-structure: recurring mathematical relation or task structure.
- process: modeling, investigation, or data workflow.
- outcome: competency or academic-quality descriptor.
- curriculum-mapping: course, examination, grade/stage, or school mapping metadata.

A candidate module must not be promoted to a canonical node merely because it has one of these labels. NORTHSTAR-003 must define entity identity, granularity, required fields, and validation rules.

## 6. Cross-stage navigation and continuity

Use the X-01 to X-10 continuity register in the coverage matrix as a separate navigation layer. It may help reviewers find related content across stages, but it does not establish a direct prerequisite, equivalence relation, transformation rule, or canonical graph edge.

NORTHSTAR-004 must define relation types and evidence requirements before any such link is represented as a knowledge-graph relation.

## 7. V1 overlay

The taxonomy covers the long-term junior-high and senior-high curriculum. V1 remains restricted to quadratic functions under the current approved scope. The V1 overlay must be maintained as release metadata on relevant curriculum mappings, not by deleting or hiding out-of-V1 curriculum content from the long-term taxonomy.

A row marked as supporting context does not imply that the supporting topic is implemented as a standalone V1 module. A curriculum row marked V1 does not imply implementation or learner-use approval without the V1 mathematical quality gates.

## 8. Review checklist

- [ ] Mathematics reviewer confirms the top-level groupings preserve official curriculum structure.
- [ ] Course-type distinctions are confirmed.
- [ ] Outcome and implementation layers are not mixed into mathematical content taxonomy.
- [ ] No textbook chapter order has been used as canonical taxonomy.
- [ ] Candidate module typing remains provisional.
- [ ] Cross-stage links remain hypotheses until NORTHSTAR-004.
- [ ] V1 overlay remains quadratic-function-only.

## References

- [Curriculum Coverage Matrix](./curriculum-coverage-matrix.md)
- [NORTHSTAR-001 Requirements Extraction Log](./requirements-extraction-log.md)
- [Curriculum Source Register](./sources/curriculum-source-register.md)
- [DR-005](../decisions/DR-005-northstar-curriculum-and-knowledge-architecture.md)
- [DR-004](../decisions/DR-004-northstar-v1-one-way-reasoning-instruction.md)
