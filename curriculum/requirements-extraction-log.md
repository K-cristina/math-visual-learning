# Curriculum Requirements Extraction Log

- Version: 0.1
- Date: 2026-12-11
- Status: Initial structure index only; not a complete requirements extraction.
- Related task: NORTHSTAR-001
- Source register: [Curriculum Source Register](./sources/curriculum-source-register.md)

## Extraction rules

Each formal requirement must be captured as a separate record with a stable ID and traceable official source location. Keep verbatim official wording, concise paraphrase, and analyst interpretation in separate fields. Do not infer a knowledge-point ID before the canonical schema is approved.

## Required record template

| Field | Required content |
|---|---|
| Requirement ID | Stable ID, e.g. JH-REQ-0001 / SH-REQ-0001 |
| Source ID | CN-MATH-JH-2022 or CN-MATH-SH-2020R |
| Stage/course | Explicit stage, grade, or course module if stated |
| Domain | Official content domain |
| Section/page | Exact section and page |
| Requirement type | Content requirement / academic requirement / quality expectation / teaching suggestion / other |
| Official wording | Short excerpt only where needed and permitted |
| Faithful summary | Concise summary without changing scope |
| Analyst interpretation | Candidate concepts or knowledge-point groupings, clearly marked |
| Review status | Unreviewed / extracted / teacher reviewed / accepted |
| Notes | Ambiguities, conditions, and dependencies |

## Initial structure index

The entries below identify document structure and extraction targets. They are not yet atomic requirement records.

### Junior-high standard — initial index

| Index ID | Content area / structure | Extraction status | Notes |
|---|---|---|---|
| JH-IDX-01 | Number and algebra | Initial index | Extract number/operation, quantity relationships, equations/inequalities, functions and related content from the official standard |
| JH-IDX-02 | Space and graphics | Initial index | Extract figure properties, transformations, measurement, proof/reasoning and coordinate-related content |
| JH-IDX-03 | Statistics and probability | Initial index | Extract data, statistical reasoning, random events and probability content |
| JH-IDX-04 | Integrated and practical themes | Initial index | Keep cross-domain themes distinct from atomic mathematical concepts |
| JH-IDX-05 | Academic requirements and quality expectations | Pending detailed extraction | Preserve stage-specific requirements and quality descriptors |

The official 2022 standard's structure and text include content on number and algebra, figures and geometry, statistics and probability, and integrated/practical learning. Exact section/page mapping remains to be completed from the PDF.

### Senior-high standard — initial index

| Index ID | Content area / structure | Extraction status | Notes |
|---|---|---|---|
| SH-IDX-01 | Preliminaries and curriculum structure | Pending attachment inspection | Verify exact section and course organization from the official mathematics attachment |
| SH-IDX-02 | Functions | Pending attachment inspection | Extract function concepts, properties, representations, and course requirements |
| SH-IDX-03 | Geometry and algebraic geometry | Pending attachment inspection | Verify official domain names and module placement |
| SH-IDX-04 | Number systems, equations, sequences, and related algebra | Pending attachment inspection | Do not assume the provisional taxonomy matches the official standard |
| SH-IDX-05 | Probability and statistics | Pending attachment inspection | Verify content and module requirements |
| SH-IDX-06 | Mathematical modeling, reasoning, and core competencies | Pending attachment inspection | Distinguish cross-cutting competencies from content knowledge points |

## First-pass evidence notes

1. The junior-high official PDF includes a section describing junior-high content areas and the relationship between algebraic expressions, functions, graphs, equations, and inequalities. This supports extracting both content knowledge and cross-representation requirements, but does not by itself define the canonical graph edges.
2. The junior-high standard emphasizes connections among mathematical knowledge and learning stages. Treat this as curriculum-design evidence, not as proof of a specific prerequisite edge.
3. The senior-high standard's exact internal mathematics file and section/page references have not yet been inspected. Do not fill the senior-high rows from memory or textbook chapter lists.

## Work remaining

- [ ] Extract exact junior-high section names, page references, and content requirements.
- [ ] Extract the official senior-high mathematics file from the Ministry attachment package.
- [ ] Record exact senior-high section names, course modules, content requirements, and page references.
- [ ] Check for later official replacement/amendment notices.
- [ ] Add individual requirement records with stable IDs.
- [ ] Conduct a completeness and traceability review.
- [ ] Request mathematics-teacher review for ambiguous groupings and grade/module mappings.

## Status rule

This log is an initial extraction index. It must not be reported as a complete curriculum inventory or as NORTHSTAR-001 complete until all acceptance criteria in the task card are satisfied.
