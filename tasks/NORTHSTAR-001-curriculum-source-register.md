# NORTHSTAR-001 — Curriculum Source Register and Requirements Extraction

- Task ID: NORTHSTAR-001
- Status: In Progress
- Priority: P0 — stage entry task
- Owner: Project owner / AI work partner
- Started: 2026-12-11
- Related decision: DR-005
- Depends on: None

## Objective

Identify, verify, and register the official mainland China national mathematics curriculum standards for junior-high and senior-high school. Extract a traceable first-pass inventory of curriculum content requirements and learning expectations without turning textbook chapter order into the canonical knowledge model.

## Inputs

- DR-005 — Northstar Curriculum Coverage and Knowledge Architecture.
- Official Ministry of Education notices and standard documents.
- Existing product scope and project working rules.

## Scope

### In scope
1. Register the junior-high and senior-high mathematics curriculum standard sources.
2. Verify official issuing authority, title, edition, publication/implementation information, and official source URL.
3. Check for later official replacement/amendment notices as of the task execution date.
4. Record the standard's structural organization and relevant mathematics content domains.
5. Define a traceable extraction format for curriculum requirements.
6. Extract a first-pass index of content areas and requirement sections, preserving source chapter/section/page references where available.
7. Record ambiguities, version risks, and items requiring expert confirmation.

### Out of scope
- Full knowledge-point graph construction.
- Textbook chapter mapping.
- Final prerequisite relationship judgments.
- Detailed teaching content authoring.
- MVP or software implementation.
- Claiming that an initial index is a complete curriculum coverage matrix.

## Source verification rules

- Prefer official Ministry of Education sources and the Curriculum and Textbook Research Institute's official resource-center catalog.
- Record source URL, formal document title, issuing body, document number where available, publication date, edition, and access/check date.
- Distinguish a standard document from a notice announcing or distributing it.
- A search result or secondary summary is not sufficient evidence for a curriculum requirement.
- If an official later-revision notice is found, pause baseline freeze and record the required decision.
- If no later replacement is found in the checked official sources, state that narrowly; do not claim universal proof that no later notice exists.

## Required outputs

1. `curriculum/sources/curriculum-source-register.md`
2. `curriculum/requirements-extraction-log.md`
3. Updated task status and unresolved-issues list in this task card.

## Extraction record fields

Each extracted requirement should include:

- Requirement ID.
- Stage / grade or course module, when explicitly stated.
- Content domain and subdomain.
- Official standard section and page.
- Requirement type (content requirement, academic requirement, quality expectation, teaching suggestion, or other).
- Original requirement wording or a concise faithful summary.
- Canonical knowledge candidates (clearly marked as analyst interpretation).
- Source URL and edition.
- Extraction status.
- Reviewer / review status.
- Notes and unresolved questions.

Do not merge an official statement and an analyst-inferred knowledge point into one untraceable field.

## Work plan

1. Verify the two selected standards against official Ministry of Education notices.
2. Record the source documents and direct official URLs.
3. Check official notices and relevant ministry updates for a later replacement or amendment.
4. Inspect the standards' mathematical content structures.
5. Create a first-pass source-to-requirement index.
6. Mark content requiring detailed extraction or mathematics-teacher review.
7. Report completion evidence and remaining gaps.

## Acceptance criteria

- [x] Both standards have official source records with title, edition, issuing authority, date, and URL.
- [x] The source document is distinguished from its distribution notice.
- [x] The initial currency check is documented with search scope, date, findings, and limitations.
- [x] Junior-high and senior-high content structures are separately indexed.
- [x] Selected first-pass requirements have source section/page references.
- [x] Official requirements and analyst interpretations are separated.
- [x] No textbook sequence is treated as the canonical knowledge order.
- [x] Missing source material, uncertain page references, and review needs are recorded.
- [x] No unsupported claim of complete curriculum coverage is made.

## Current findings (2026-12-11)

- Junior-high standard: 《义务教育数学课程标准（2022年版）》, issued under 教材〔2022〕2号. The Ministry notice states implementation from the 2022 autumn semester. The Ministry-hosted PDF and the Curriculum and Textbook Research Institute's current resource-center listing have been located.
- Senior-high standard: 《普通高中数学课程标准（2017年版2020年修订）》, issued under 教材〔2020〕3号. The Ministry distribution notice, full mathematics PDF in the People's Education Press collection, and the Curriculum and Textbook Research Institute's current resource-center listing have been located.
- The official resource-center catalog checked on 2026-12-11 lists the junior-high 2022 edition and the senior-high 2017/2020-revised edition.
- The first-pass index now records junior-high content areas and selected senior-high compulsory/selective-compulsory themes with printed page ranges. The junior-high quadratic-function requirement is verified at printed page 60.
- The curriculum standards are source records; candidate knowledge modules in the extraction log are analyst interpretations, not official taxonomy or approved graph nodes.

## Current blockers / open questions

1. Complete detailed extraction of all junior-high and senior-high content requirements, including electives and academic-quality descriptors.
2. Complete detailed extraction of all content requirements and preserve exact section/page references before freezing the coverage matrix.
3. Confirm all requirement rows against the full standard documents and preserve precise section/page references.
4. Obtain mathematics-teacher review for ambiguous groupings, grade/course placement, and curriculum interpretation.
5. Re-check formal replacement/amendment notices immediately before the curriculum baseline is frozen.
6. Decide separately whether regional implementation requirements need their own mapping layer.

## Progress evidence

- Source register: `curriculum/sources/curriculum-source-register.md`
- Extraction log: `curriculum/requirements-extraction-log.md`
- Official junior-high standard PDF: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
- Official senior-high standard PDF: https://www.pep.com.cn/xw/zt/rjwy/gzkb2020/202205/P020220517519489596282.pdf
- Current standard catalogs: https://www.ictr.edu.cn/download_center/ywjy.html and https://www.ictr.edu.cn/download_center/put.html

## Exit decision

NORTHSTAR-001 is complete only after detailed extraction, currency re-check, and traceability review. Completion does not automatically complete NORTHSTAR-002 or approve the knowledge graph.
