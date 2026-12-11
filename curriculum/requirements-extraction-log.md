# Curriculum Requirements Extraction Log

- Version: 0.2
- Date: 2026-12-11
- Status: First-pass structure and selected requirement extraction; not a complete curriculum inventory.
- Related task: NORTHSTAR-001
- Source register: [Curriculum Source Register](./sources/curriculum-source-register.md)

## Extraction rules

Each formal requirement must be captured as a separate record with a stable ID and traceable official source location. Keep official wording, concise paraphrase, and analyst interpretation separate. The records below are concise summaries, not verbatim reproductions. Candidate knowledge-point groupings are analyst interpretations and must be reviewed before entering the canonical graph.

## Required record template

| Field | Required content |
|---|---|
| Requirement ID | Stable ID, e.g. JH-REQ-0001 / SH-REQ-0001 |
| Source ID | CN-MATH-JH-2022 or CN-MATH-SH-2020R |
| Stage/course | Explicit stage, grade, or course module if stated |
| Domain | Official content domain |
| Section/page | Exact section and printed page |
| Requirement type | Content requirement / academic requirement / quality expectation / teaching suggestion / other |
| Official wording | Short excerpt only where needed and permitted |
| Faithful summary | Concise summary without changing scope |
| Analyst interpretation | Candidate concepts or knowledge-point groupings, clearly marked |
| Review status | Unreviewed / extracted / teacher reviewed / accepted |
| Notes | Ambiguities, conditions, and dependencies |

## Junior-high standard — structural index

The 2022 standard's table of contents identifies the junior-high content section beginning on printed page 53:

| Index ID | Official content area | Printed pages | Extraction status |
|---|---|---:|---|
| JH-IDX-01 | Number and algebra | 53–61 | Structure and selected content inspected |
| JH-IDX-02 | Figures and geometry | 62–72 | Structure inspected; detailed extraction pending |
| JH-IDX-03 | Statistics and probability | 73–76 | Structure and selected content inspected |
| JH-IDX-04 | Integrated and practice | 77–79 | Structure and selected content inspected |
| JH-IDX-05 | Academic quality | 80–83 | To be extracted |
| JH-IDX-06 | Curriculum implementation | 84 onward | Not part of atomic knowledge inventory; retain as teaching/implementation context |

The standard identifies the fourth stage as grades 7–9. It describes the number-and-algebra area through the themes of number and expressions, equations and inequalities, and functions. It describes junior-high geometry through figure properties, figure transformations, and figures with coordinates. Junior-high statistics and probability include sampling/data analysis and probability of random events.

## Senior-high standard — structural index

The 2017 edition revised in 2020 organizes content by compulsory, selective compulsory, and elective courses.

### Compulsory courses

The standard identifies five themes (printed pages 13–34):

1. Preparatory knowledge: sets, common logical language, equality/inequality, and viewing quadratic equations/inequalities from the function perspective.
2. Functions: function concepts/properties, power/exponential/logarithmic functions, trigonometric functions, and applications.
3. Geometry and algebra: plane vectors and applications, complex numbers, and introductory solid geometry.
4. Probability and statistics.
5. Mathematical modeling and mathematical inquiry activities.

### Selective compulsory courses

The standard identifies four themes (printed pages 36–49):

1. Functions: sequences and single-variable function derivatives/applications.
2. Geometry and algebra: spatial vectors and solid geometry; analytic geometry.
3. Probability and statistics: counting principles, probability, and statistics.
4. Mathematical modeling and mathematical inquiry activities.

Elective courses begin on printed page 50. Academic quality begins on page 74. Implementation recommendations begin on page 80. Detailed extraction of electives and academic-quality descriptors remains pending.

## First-pass requirement records

These records are source-indexed summaries. They are not yet teacher-reviewed atomic knowledge-point definitions.

| Requirement ID | Source | Section / printed page | Requirement type | Faithful summary | Candidate interpretation | Status |
|---|---|---|---|---|---|---|
| JH-REQ-0001 | CN-MATH-JH-2022 | IV. Curriculum Content, Junior High, Number and Algebra, pp. 53–61 | Content requirement | Junior-high number and algebra covers number/expressions, equations/inequalities, and functions. | Candidate modules: real numbers, algebraic expressions, equations, inequalities, functions. | Extracted |
| JH-REQ-0002 | CN-MATH-JH-2022 | IV. Curriculum Content, Junior High, Figures and Geometry, pp. 62–72 | Content requirement | Junior-high geometry covers figure properties, transformations, and figures with coordinates. | Candidate modules: Euclidean geometry, transformations, coordinate geometry. | Extracted |
| JH-REQ-0003 | CN-MATH-JH-2022 | IV. Curriculum Content, Junior High, Statistics and Probability, pp. 73–76 | Content requirement | Junior-high statistics/probability covers sampling and data analysis, and probability of random events. | Candidate modules: descriptive statistics, sampling, probability. | Extracted |
| JH-REQ-0004 | CN-MATH-JH-2022 | IV. Curriculum Content, Junior High, Integrated and Practice, pp. 77–79 | Content requirement | Students apply mathematics and related disciplines to real contexts through problem formulation, analysis, modeling, and solution. | Candidate cross-domain task structures; not an atomic knowledge point. | Extracted |
| JH-REQ-0005 | CN-MATH-JH-2022 | IV. Curriculum Content, Junior High, Functions, p. 60 | Content requirement | The standard includes quadratic-function expressions, graphs, properties, vertex form, extrema, and relation to quadratic equations. | Candidate knowledge module: quadratic function and algebra-graph relationships. | Extracted; page verified |
| SH-REQ-0001 | CN-MATH-SH-2020R | IV. Curriculum Content, Compulsory Courses, pp. 13–34 | Content requirement | Compulsory mathematics is organized into preparatory knowledge, functions, geometry/algebra, probability/statistics, and modeling/inquiry. | Top-level course-domain mapping. | Extracted |
| SH-REQ-0002 | CN-MATH-SH-2020R | IV. Curriculum Content, Compulsory Courses, Function theme, pp. 18–24 | Content requirement | Functions include concepts/properties, power/exponential/logarithmic functions, trigonometric functions, and applications. | Candidate function modules and representation links. | Extracted |
| SH-REQ-0003 | CN-MATH-SH-2020R | IV. Curriculum Content, Compulsory Courses, Geometry and Algebra theme, pp. 24–30 | Content requirement | Geometry/algebra includes plane vectors, complex numbers, and introductory solid geometry. | Candidate algebraic/geometric representation modules. | Extracted |
| SH-REQ-0004 | CN-MATH-SH-2020R | IV. Curriculum Content, Compulsory Courses, Probability and Statistics theme, pp. 30–34 | Content requirement | Probability and statistics are part of the compulsory course content. | Candidate probability/statistics modules. | Extracted |
| SH-REQ-0005 | CN-MATH-SH-2020R | IV. Curriculum Content, Selective Compulsory Courses, pp. 36–49 | Content requirement | Selective compulsory content includes sequences, derivatives, spatial vectors/solid geometry, analytic geometry, counting, probability/statistics, and modeling/inquiry. | Candidate advanced modules; preserve course type mapping. | Extracted |

## Evidence notes

1. The junior-high standard's contents page identifies the four junior-high content areas and their printed page starts. The junior-high section explicitly labels the fourth stage as grades 7–9.
2. The junior-high number-and-algebra section describes three themes: number and expressions, equations and inequalities, and functions. The geometry section describes figure properties, transformations, and figures with coordinates.
3. The junior-high standard's quadratic-function content connects expressions, graphs, vertex form, extrema, and quadratic equations. This is a useful source-grounded candidate module, but exact page numbering should be confirmed against the final PDF pagination before the matrix is frozen.
4. The senior-high standard explicitly organizes compulsory and selective compulsory content by themes and modules. Its selective compulsory course includes sequences and derivatives, spatial vectors and solid geometry, analytic geometry, counting, probability, and statistics.
5. Curriculum themes and learning requirements are not identical to atomic mathematical knowledge points. Candidate interpretations must be normalized later under NORTHSTAR-003.

## Work remaining

- [x] Identify official junior-high and senior-high standards and direct PDF links.
- [x] Record official source catalog entries and edition information.
- [x] Create the first-pass junior-high and senior-high structure index.
- [x] Extract selected high-level content requirements with printed page ranges.
- [x] Verify the exact printed page reference for the junior-high quadratic-function requirement (p. 60).\n- [ ] Complete remaining detailed requirement records.
- [ ] Extract detailed content requirements, including electives and academic-quality descriptors.
- [ ] Re-check for formal replacement/amendment notices immediately before freezing the baseline.
- [ ] Conduct completeness and traceability review.
- [ ] Obtain mathematics-teacher review for ambiguous groupings and stage mappings.

## Status rule

This log is a first-pass extraction. It must not be reported as a complete curriculum inventory or as NORTHSTAR-001 complete until all acceptance criteria in the task card are satisfied.
