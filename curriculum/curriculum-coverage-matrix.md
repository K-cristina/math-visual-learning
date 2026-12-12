# Northstar Curriculum Coverage Matrix

- Version: 0.2-draft
- Date: 2026-12-12
- Status: Draft — AI-compiled from NORTHSTAR-001 v0.4; not yet mathematics-teacher reviewed
- Task: NORTHSTAR-002
- Decision baseline: DR-006 (supersedes DR-004 V1 topic boundary)
- V1 boundary: DR-006 and current `product/northstar-v1-scope.md`
- Source register: [Curriculum Source Register](./sources/curriculum-source-register.md)
- Requirement inventory: [Requirements Extraction Log](./requirements-extraction-log.md)

## 1. Purpose and interpretation rules

This matrix organizes the existing source-traceable requirement inventory into a curriculum coverage view. It is not a canonical knowledge graph, a complete atomic knowledge-point catalogue, a textbook sequence, or an implementation plan.

Interpretation labels:

- **Official requirement**: a requirement or curriculum-structure statement summarized in NORTHSTAR-001. The matrix does not reproduce the full standard text.
- **Candidate module**: analyst interpretation of the requirement. It is a provisional grouping, not an approved canonical node.
- **Long-term coverage**: intended Northstar curriculum coverage across junior high and senior high.
- **V1 delivery**: the current release boundary. Only quadratic functions are the initial topic boundary; appearance in a junior-high or senior-high source row does not expand V1.
- **Grade placement**: recorded only at the granularity supported by the standard. The junior-high standard describes the fourth stage (grades 7–9), not a per-grade sequence. Senior-high requirements are recorded by course type; no per-grade placement is inferred.

## 2. Curriculum source and coverage model

| Source ID | Stage | Official standard | Coverage level recorded | Source status |
|---|---|---|---|---|
| CN-MATH-JH-2022 | Junior high | 《义务教育数学课程标准（2022年版）》 | Fourth stage, grades 7–9; no unsupported per-grade allocation | Official source registered; 2022-05-09 corrected attachment is authoritative |
| CN-MATH-SH-2020R | Senior high | 《普通高中数学课程标准（2017年版2020年修订）》 | Compulsory, selective compulsory, and elective A–E | Official source registered; elective courses remain school-selected/student-chosen |

The 2026-12-12 source-currency check found no formally issued replacement mathematics standard in the official notices/catalogues checked. This is a bounded check, not a guarantee that no unindexed document exists. Re-check before freezing the matrix.

## 3. Junior-high coverage matrix

**Stage rule:** All rows below are fourth-stage junior-high requirements (grades 7–9). The standard does not justify assigning each topic to a specific grade in this matrix.

| Requirement ID | Curriculum domain / official topic | Course type | Stage / grade | Printed page(s) | Candidate module grouping (provisional) | Long-term coverage | V1 delivery relation | Evidence / review |
|---|---|---|---|---:|---|---|---|---|
| JH-NA-01 | Number and algebra — rational numbers | National compulsory curriculum | JH fourth stage, grades 7–9 | 53–54 | Number systems; order; absolute value; powers; operations | In scope | Foundation only; not a separate V1 topic | Source-extracted |
| JH-NA-02 | Number and algebra — real numbers and radicals | National compulsory curriculum | JH fourth stage, grades 7–9 | 54–55 | Real-number system; irrational numbers; roots; radicals; approximation | In scope | Foundation only | Source-extracted |
| JH-NA-03 | Number and algebra — algebraic expressions | National compulsory curriculum | JH fourth stage, grades 7–9 | 55–56 | Algebraic expressions; polynomial operations; identities; factorization | In scope | Foundation only | Source-extracted |
| JH-NA-04 | Equations — linear/quadratic equations and systems | National compulsory curriculum | JH fourth stage, grades 7–9 | 56–57 | Equations; solution sets; discriminant; root–coefficient relation | In scope | Supporting knowledge only; not independent V1 expansion | Source-extracted; optional simple three-variable systems retained as optional |
| JH-NA-05 | Inequalities | National compulsory curriculum | JH fourth stage, grades 7–9 | 56–57 | Inequalities; solution sets; systems; inequality properties | In scope | Supporting knowledge only | Source-extracted |
| JH-NA-06 | Function concept and representations | National compulsory curriculum | JH fourth stage, grades 7–9 | 56–60 | Function concept; tables; graphs; symbolic forms; variable dependence | In scope | Direct conceptual support for quadratic-function V1 | Source-extracted |
| JH-NA-07 | Linear and proportional relationships | National compulsory curriculum | JH fourth stage, grades 7–9 | 56–60 | Proportionality; linear functions; modeling | In scope | Outside V1 topic boundary | Source-extracted |
| JH-NA-08 | Quadratic functions | National compulsory curriculum | JH fourth stage, grades 7–9 | 57–60 | Quadratic function; graph; vertex; symmetry axis; extrema; function-equation relation | In scope | **V1 initial topic boundary**; exact supported sub-scope remains governed by V1 scope and test-set review | Source-extracted; candidate modules not canonical nodes |
| JH-NA-09 | Inverse-proportional functions | National compulsory curriculum | JH fourth stage, grades 7–9 | 57–60 | Inverse-proportional function; graph; parameter sign; modeling | In scope | Outside V1 topic boundary | Source-extracted |
| JH-GEO-01 | Geometry — points, lines, planes, segments, angles | National compulsory curriculum | JH fourth stage, grades 7–9 | 62–63 | Basic geometric objects; distance; angle; construction | In scope | Outside V1 topic boundary | Source-extracted |
| JH-GEO-02 | Geometry — intersecting and parallel lines | National compulsory curriculum | JH fourth stage, grades 7–9 | 63–64 | Angle relations; parallel-line criteria; transversals | In scope | Outside V1 topic boundary | Source-extracted |
| JH-GEO-03 | Geometry — triangles | National compulsory curriculum | JH fourth stage, grades 7–9 | 64–66 | Triangle properties; congruence; special triangles; Pythagorean theorem and converse; proof | In scope | Outside V1 topic boundary | Corrected after teacher review D-01 |
| JH-GEO-04 | Geometry — quadrilaterals | National compulsory curriculum | JH fourth stage, grades 7–9 | 65–66 | Parallelogram; rectangle; rhombus; square; hierarchy | In scope | Outside V1 topic boundary | Source-extracted |
| JH-GEO-05 | Geometry — circles | National compulsory curriculum | JH fourth stage, grades 7–9 | 66–67 | Circle; chord; arc; central/inscribed angles; tangents | In scope | Outside V1 topic boundary | Source-extracted |
| JH-GEO-06 | Geometry — reasoning and proof | National compulsory curriculum | JH fourth stage, grades 7–9 | 66–67 | Definitions; theorem structure; direct proof; counterexample; contradiction | In scope | Reasoning quality is relevant generally; this row does not expand V1 topic coverage | Source-extracted |
| JH-GEO-07 | Transformations — axial symmetry | National compulsory curriculum | JH fourth stage, grades 7–9 | 67–68 | Reflection; symmetry axis; invariants | In scope | Outside V1 topic boundary | Source-extracted |
| JH-GEO-08 | Transformations — rotation and central symmetry | National compulsory curriculum | JH fourth stage, grades 7–9 | 67–68 | Rotation; center; central symmetry; invariants | In scope | Outside V1 topic boundary | Source-extracted |
| JH-GEO-09 | Transformations — translation | National compulsory curriculum | JH fourth stage, grades 7–9 | 68 | Translation; displacement; invariants | In scope | Outside V1 topic boundary | Source-extracted |
| JH-GEO-10 | Transformations — similarity and right-triangle trigonometry | National compulsory curriculum | JH fourth stage, grades 7–9 | 68–69 | Ratio; similarity; scale factor; similar triangles; trigonometric ratios | In scope | Outside V1 topic boundary | Source-extracted |
| JH-GEO-11 | Projections and views | National compulsory curriculum | JH fourth stage, grades 7–9 | 69 | Projection; orthographic views; solids; nets | In scope | Outside V1 topic boundary | Source-extracted |
| JH-GEO-12 | Figures and coordinates — position and coordinates | National compulsory curriculum | JH fourth stage, grades 7–9 | 69–70 | Cartesian plane; coordinates; location | In scope | Outside V1 topic boundary | Source-extracted |
| JH-GEO-13 | Figures and coordinates — transformations and coordinates | National compulsory curriculum | JH fourth stage, grades 7–9 | 69–72 | Coordinate transformations; algebraic/geometric representations | In scope | Outside V1 topic boundary | Source-extracted |
| JH-SP-01 | Statistics — data collection and analysis | National compulsory curriculum | JH fourth stage, grades 7–9 | 73–75 | Sampling; data lifecycle; center/spread; quartiles; box plots | In scope | Outside V1 topic boundary | Source-extracted; quartile/box-plot requirement verified in NORTHSTAR-001 correction pass |
| JH-SP-02 | Probability — random events and probability | National compulsory curriculum | JH fourth stage, grades 7–9 | 75–76 | Random experiments; events; probability; empirical frequency | In scope | Outside V1 topic boundary | Source-extracted |
| JH-IP-01 | Integrated and practice — thematic/project learning | National compulsory curriculum | JH fourth stage, grades 7–9 | 77–79 | Modeling; investigation; interdisciplinary/project workflow | In scope as cross-domain learning context | Not a standalone V1 topic | Source-extracted |
| JH-AQ-01 | Academic quality — meaning and dimensions | Curriculum outcome framework | JH fourth stage, grades 7–9 | 80–81 | Stage-level outcome and competency descriptors | In scope as outcome mapping | Not a mathematical topic or V1 feature requirement | Source-extracted; keep separate from knowledge modules |
| JH-AQ-02 | Academic quality — fourth-stage achievement | Curriculum outcome framework | JH fourth stage, grades 7–9 | 81–83 | Competency/outcome mapping; evidence dimensions | In scope as outcome mapping | Not a mathematical topic or V1 feature requirement | Source-extracted; requires later assessment-model design |

## 4. Senior-high coverage matrix

**Course-type rules:**

- **Compulsory** is the common senior-high curriculum foundation.
- **Selective compulsory** is a selected academic pathway and must remain distinguishable from compulsory content.
- **Elective A–E** is school-selected/student-chosen. It is not universal compulsory content.
- No grade-by-grade placement is inferred from the current extraction.

| Requirement ID | Curriculum domain / official topic | Course type | Stage / grade | Printed page(s) | Candidate module grouping (provisional) | Long-term coverage | V1 delivery relation | Evidence / review |
|---|---|---|---|---:|---|---|---|---|
| SH-STR-01 | Course structure | Curriculum structure | Senior high; course framework | 9–12 | Course-type and choice metadata | Required mapping layer | Not a V1 topic | Source-extracted |
| SH-STR-02 | Compulsory course structure | Compulsory | Senior high; no grade allocation | 13–35 | 8 credits / 144 suggested hours; common foundation | In scope | Only quadratic functions may be selected for V1 | Source-extracted |
| SH-STR-03 | Selective compulsory course structure | Selective compulsory | Senior high; no grade allocation | 36–49 | 6 credits; selected academic pathway | In scope, separately classified | Outside V1 unless separately approved | Source-extracted |
| SH-STR-04 | Elective course structure | Elective A–E | Senior high; school/student choice | 50–73 | Elective category and provider mapping | In scope as optional extension layer | Outside V1 | Source-extracted |
| SH-C-01 | Preparatory knowledge — sets | Compulsory | Senior high | 14–16 | Sets; notation; operations; Venn representation | In scope | Outside V1 topic boundary | Source-extracted |
| SH-C-02 | Preparatory knowledge — logical language | Compulsory | Senior high | 14–17 | Propositions; quantifiers; implication; necessary/sufficient conditions | In scope | Reasoning context only; not a separate V1 topic | Source-extracted |
| SH-C-03 | Preparatory knowledge — equality and inequality | Compulsory | Senior high | 14–17 | Equality/inequality properties; equivalent transformations | In scope | Supporting mathematical foundation only | Source-extracted |
| SH-C-04 | Quadratic equations/inequalities through functions | Compulsory | Senior high | 14–17 | Function zeros; root count; sign analysis; function-equation-inequality links | In scope | Direct conceptual support for quadratic-function V1; exact boundary remains in V1 scope | Source-extracted |
| SH-C-05 | Function concept and properties | Compulsory | Senior high | 18–20 | Function abstraction; domain/range; monotonicity; extrema; parity/periodicity; representations | In scope | Select quadratic-function subset only | Source-extracted |
| SH-C-06 | Power, exponential and logarithmic functions | Compulsory | Senior high | 19–21 | Power/exponential/logarithmic functions; laws; inverse relationship | In scope | Outside V1 topic boundary | Source-extracted |
| SH-C-07 | Trigonometric functions | Compulsory | Senior high | 20–22 | Radians; unit circle; trigonometric functions; identities; graphs | In scope | Outside V1 topic boundary | Source-extracted |
| SH-C-08 | Function applications | Compulsory | Senior high | 22–24 | Function modeling; parameter interpretation; equation solving | In scope | Only if directly within approved quadratic-function test scope | Source-extracted |
| SH-C-09 | Plane vectors and applications | Compulsory | Senior high | 24–26 | Vectors; coordinates; dot product; vector proof; triangle-solving | In scope | Outside V1 topic boundary | Source-extracted |
| SH-C-10 | Complex numbers | Compulsory | Senior high | 26–27 | Complex plane; algebraic form; operations; geometric meaning | In scope | Outside V1 topic boundary | Source-extracted |
| SH-C-11 | Introductory solid geometry | Compulsory | Senior high | 27–29 | Solids; spatial relations; proof; surface area/volume; 3D representation | In scope | Outside V1 topic boundary | Source-extracted |
| SH-C-12 | Probability | Compulsory | Senior high | 30–31 | Sample spaces; event operations; classical probability; independence | In scope | Outside V1 topic boundary | Source-extracted |
| SH-C-13 | Statistics | Compulsory | Senior high | 31–33 | Sampling; distributions; statistical characteristics; inference | In scope | Outside V1 topic boundary | Source-extracted |
| SH-C-14 | Modeling and inquiry activities | Compulsory | Senior high | 34–35 | Modeling lifecycle; inquiry; presentation | In scope as cross-domain process | Not a standalone V1 topic | Source-extracted |
| SH-SC-01 | Sequences | Selective compulsory | Senior high | 36–38 | Sequences; arithmetic/geometric progressions; recursion; sums | In scope | Outside V1 topic boundary | Source-extracted; mathematical induction remains explicitly optional (*) |
| SH-SC-02 | Derivatives and applications | Selective compulsory | Senior high | 38–40 | Limit intuition; derivative; monotonicity; extrema; optimization | In scope | Outside V1 topic boundary | Source-extracted |
| SH-SC-03 | Spatial vectors and solid geometry | Selective compulsory | Senior high | 41–43 | Spatial vectors; 3D coordinates; lines/planes; metric relations | In scope | Outside V1 topic boundary | Source-extracted; D-07 page audit remains open for this range |
| SH-SC-04 | Plane analytic geometry | Selective compulsory | Senior high | 42–45 | Lines; circles; conics; locus-equation translation | In scope | Outside V1 topic boundary | Source-extracted; D-07 page audit remains open for this range |
| SH-SC-05 | Counting principles | Selective compulsory | Senior high | 46–47 | Addition/multiplication principles; permutations; combinations; binomial theorem | In scope | Outside V1 topic boundary | Source-extracted |
| SH-SC-06 | Probability | Selective compulsory | Senior high | 46–48 | Conditional probability; random variables; distributions; expectation/variance | In scope | Outside V1 topic boundary | Source-extracted; D-07 page audit remains open for this range |
| SH-SC-07 | Statistics | Selective compulsory | Senior high | 47–49 | Correlation; linear regression; contingency tables; independence testing | In scope | Outside V1 topic boundary | Source-extracted; D-07 page audit remains open for this range |
| SH-SC-08 | Modeling and inquiry activities | Selective compulsory | Senior high | 49 | Extended modeling and investigation | In scope as cross-domain process | Not a standalone V1 topic | Source-extracted |
| SH-E-01 | Elective A — mathematics/science-oriented | Elective A | Senior high; school/student choice | 50–56 | Calculus; spatial vectors/algebra; probability/statistics | Optional long-term extension | Outside V1 | Topic families only; not atomized |
| SH-E-02 | Elective B — economics/society/selected STEM | Elective B | Senior high; school/student choice | 56–62 | Calculus; spatial vectors/algebra; applied statistics; models | Optional long-term extension | Outside V1 | Topic families only; not atomized |
| SH-E-03 | Elective C — humanities-oriented | Elective C | Senior high; school/student choice | 63–68 | Logic; models; social survey/data analysis | Optional long-term extension | Outside V1 | Topic families only; not atomized |
| SH-E-04 | Elective D — sports and arts-oriented | Elective D | Senior high; school/student choice | 68–70 | Mathematics in aesthetics, music, visual arts, sports | Optional long-term extension | Outside V1 | Topic families only; not atomized |
| SH-E-05 | Elective E — school-developed/university-preparatory | Elective E | Senior high; school/provider-defined | 70–73 | Extension topics; everyday mathematics; university preparation | Optional long-term extension | Outside V1 | Topic families only; provider-specific mapping required |
| SH-AQ-01 | Academic quality — meaning | Curriculum outcome framework | Senior high | 74 | Integrated competency/content outcomes | In scope as outcome mapping | Not a mathematical topic | Source-extracted |
| SH-AQ-02 | Academic quality — levels | Curriculum outcome framework | Senior high | 74–78 | Six core competencies and performance levels | In scope as outcome mapping | Not a V1 feature requirement | Source-extracted |
| SH-AQ-03 | Academic quality — examination/evaluation relationship | Curriculum outcome framework | Senior high | 78–79 | Assessment and examination mapping | In scope as outcome mapping | Not a V1 feature requirement | Source-extracted |
| SH-IMP-01 | Teaching/evaluation recommendations | Implementation guidance | Senior high | 80–87 | Teaching, learning, evaluation, modeling, technology guidance | Contextual guidance layer | Not direct V1 topic coverage | Source-extracted |
| SH-IMP-02 | Examination recommendations | Implementation guidance | Senior high | 88–89 | Assessment/examination mapping | Contextual guidance layer | Not direct V1 topic coverage | Source-extracted |
| SH-IMP-03 | Textbook development recommendations | Implementation guidance | Senior high | 90–94 | Textbook content/sequence/presentation metadata | Separate textbook mapping layer | Not direct V1 topic coverage | Source-extracted |
| SH-IMP-04 | Local and school implementation | Implementation guidance | Senior high | 95–99 | Regional/school implementation mapping | Separate local mapping layer | Not direct V1 topic coverage | Source-extracted |

## 5. Cross-stage continuity register

The following links are **continuity hypotheses**, not approved prerequisite edges or equivalence relations. They retain the NORTHSTAR-001 identifiers and must be reviewed under the relation semantics work in NORTHSTAR-004.

| Link ID | Junior-high requirement(s) | Senior-high requirement(s) | Continuity summary | Status |
|---|---|---|---|---|
| X-01 | JH-NA-01, JH-NA-03, JH-NA-04, JH-NA-05 | SH-C-01 to SH-C-04 | Algebra and equation reasoning connects to sets, logic, equivalence and function-based reasoning | Hypothesis; not a graph edge |
| X-02 | JH-NA-06 to JH-NA-09 | SH-C-05 to SH-C-08 | Function representations and elementary function families connect to formal function analysis | Hypothesis; not a graph edge |
| X-03 | JH-NA-08, JH-NA-04 | SH-C-04, SH-C-05 | Quadratic graph, roots, sign and equation/inequality reasoning deepen | Candidate direct curriculum bridge; relation semantics pending |
| X-04 | JH-GEO-10 | SH-C-07 | Right-triangle trigonometric ratios generalize to unit-circle trigonometric functions | Hypothesis; not a graph edge |
| X-05 | JH-GEO-12, JH-GEO-13 | SH-C-09, SH-SC-03, SH-SC-04 | Coordinate representations extend to vectors, spatial coordinates and analytic geometry | Hypothesis; not a graph edge |
| X-06 | JH-SP-01, JH-SP-02 | SH-C-12, SH-C-13, SH-SC-06, SH-SC-07 | Descriptive statistics and elementary probability deepen into probability models and inference | Hypothesis; preserve course distinctions |
| X-07 | JH-GEO-06 | SH-C-02, SH-C-09, SH-SC-04 | Geometric proof and reasoning connect to formal logic, vector proof and analytic geometry | Competency progression hypothesis |
| X-08 | JH-GEO-03 | SH-SC-03, SH-SC-04 | Pythagorean metric reasoning is reused in coordinate/vector distance and analytic geometry | Hypothesis; not a prerequisite edge |
| X-09 | JH-NA-03 | SH-SC-05 and later algebraic contexts | Factorization and identities support later symbolic transformations and binomial theorem contexts | Broad hypothesis; exact target mapping required |
| X-10 | JH-NA-04 | SH-C-04, SH-C-05 | Discriminant/root-coefficient reasoning connects to graph intersections and function sign analysis | Hypothesis; not a prerequisite edge |

## 6. Coverage status and known limitations

1. This matrix indexes the NORTHSTAR-001 unit/topic-level inventory. It does not claim to enumerate every numbered sub-requirement, teaching prompt, example, or assessment indicator in the standards.
2. Candidate modules are intentionally not assigned canonical IDs. Their mathematical identity, granularity, definitions, validity conditions, and graph relationships belong to later schema/modeling work.
3. Junior-high grade-level placement is recorded only as grades 7–9 because the source extraction supports the fourth-stage mapping, not a complete grade-by-grade textbook sequence.
4. Senior-high grade-level placement is not assigned. The matrix preserves course type and choice status instead.
5. Elective A–E topic families are not exhaustively atomized and require separate school/provider/textbook mappings.
6. Academic-quality and implementation requirements are included as curriculum/outcome/mapping layers, not mathematical knowledge modules.
7. D-07 status is inconsistent across source artifacts: extraction log v0.4 reports completion with three range corrections, while the source register and this draft still report open. The senior-high PDF was independently opened for this task; course structure and compulsory topic sections were checked. Do not treat D-07 closure as fully reconciled until the source register, extraction log, affected requirement rows, and page-level evidence are aligned.
8. The V1 quadratic-function boundary is a release boundary, not a claim that every junior-high and senior-high quadratic-function requirement is already implemented or approved for learner use. The V1 scope document and its test/review gates remain authoritative.

## 7. Review requirements before freezing

- [ ] Mathematics teacher reviews whether the domain/topic grouping is faithful to the standards.
- [ ] Mathematics teacher reviews compulsory/selective-compulsory/elective distinctions and optional (*) markers.
- [ ] Senior-high page ranges flagged by D-07 are checked against the complete official PDF.
- [ ] Junior-high and senior-high coverage gaps/ambiguities are reviewed.
- [ ] Cross-stage continuity hypotheses are confirmed, revised, or rejected without silently converting them to graph edges.
- [ ] V1 topic mapping is checked against the current V1 scope and test-set acceptance criteria.
- [ ] Candidate modules remain provisional until NORTHSTAR-003/NORTHSTAR-004 schema and relation reviews.

## 8. DR-006 scope amendment (2026-12-12)

DR-006 expands the approved V1 target from quadratic-functions-only to Grade 10 students, with intended curriculum scope from junior-high prerequisite mathematics through Grade 10 mathematics. The prior V1 quadratic-only boundary in this draft is superseded. Quadratic functions remain the first technical validation module, not the sole V1 topic.

**Important placement limitation:** neither standard assigns every listed requirement to an individual grade. The junior-high standard groups grades 7–9 as a stage. The senior-high standard defines compulsory, selective-compulsory, and elective course types; the compulsory course is a common senior-high foundation (8 credits / 144 suggested hours), not explicitly Grade 10-only. Actual Grade 10 teaching placement remains unknown until a separate textbook/school curriculum mapping source is selected and reviewed.

V1 delivery overlay:
- Junior-high rows are prerequisite candidates, not automatically independent product modules.
- Senior-high compulsory rows are long-term candidate coverage; only individually selected modules may enter the V1 supported set after problem-type and capability validation.
- Selective-compulsory and elective A–E rows are outside default V1 coverage unless separately approved.
- A curriculum row never proves implementation, mathematical verification, teacher review, or release readiness.

The first non-quadratic vertical slice recommended by Foundation-001-A is **function concept and representation**: domain of simple functions; dependency/mapping interpretation; table, graph, and analytic representations; translation between representations. It is a compulsory-course topic family with junior-high continuity (JH-NA-06), but its Grade 10 placement remains unconfirmed. See `product-support/foundation/foundation-001-capability-gap-matrix-v0.1.md`.

## References

- Junior-high source: CN-MATH-JH-2022, official Ministry PDF recorded in [source register](./sources/curriculum-source-register.md).
- Senior-high source: CN-MATH-SH-2020R, official standard PDF recorded in [source register](./sources/curriculum-source-register.md).
- Requirement IDs and faithful summaries: [NORTHSTAR-001 extraction log](./requirements-extraction-log.md).
- Product/V1 boundary: [DR-004](../decisions/DR-004-northstar-v1-one-way-reasoning-instruction.md), [DR-005](../decisions/DR-005-northstar-curriculum-and-knowledge-architecture.md), [V1 scope](../product/northstar-v1-scope.md).
