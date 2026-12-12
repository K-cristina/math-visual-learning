# NORTHSTAR-001 — Curriculum Source Register and Requirements Extraction

- Task ID: NORTHSTAR-001
- Status: AI extraction and correction pass complete — human review recorded as Approved with corrections; one low-severity page audit remains open (D-07)
- Priority: P0 — stage entry task
- Owner: Project owner / AI work partner
- Started: 2026-12-11
- Extraction pass completed: 2026-12-12
- Related decision: DR-005
- Depends on: None

## Objective

Identify and verify the official mainland China national mathematics curriculum standards for junior-high and senior-high school. Produce a traceable unit/topic-level requirements inventory without turning textbook chapter order into the canonical knowledge model.

## Inputs

- DR-005 — Northstar Curriculum Coverage and Knowledge Architecture.
- Official Ministry of Education notices and standard documents.
- Existing product scope and project working rules.

## Scope

### In scope
1. Register the junior-high and senior-high mathematics curriculum standard sources.
2. Verify issuing authority, title, edition, publication/implementation information, official URL and source currency.
3. Check official replacement/amendment notices and relevant policy signals.
4. Record the standards' structure and mathematics content domains.
5. Extract curriculum requirements to a traceable unit/topic level.
6. Index academic-quality requirements separately from content knowledge.
7. Record ambiguities, optional content, version risks and items requiring expert confirmation.

### Out of scope
- Full atomic knowledge-point graph construction.
- Textbook chapter mapping.
- Final prerequisite relationship judgments.
- Detailed teaching content authoring.
- MVP or software implementation.
- Claiming that this extraction is a teacher-approved or exhaustive atomic knowledge-point catalogue.

## Source verification rules

- Prefer Ministry of Education sources and the Curriculum and Textbook Research Institute's official resource-center catalog.
- Record source URL, formal title, issuing body, document number where available, publication date, edition, and check date.
- Distinguish a standard document from its issuing notice and from other educational standards (e.g. teaching-equipment standards).
- Preserve official corrections and edition notes.
- A search result or secondary summary is not sufficient evidence for a curriculum requirement.
- If a later formal replacement/amendment is found, pause baseline freeze and record the required version decision.
- If no replacement is found, state the search scope and limitations; do not claim universal proof of non-existence.

## Required outputs

1. `curriculum/sources/curriculum-source-register.md`
2. `curriculum/requirements-extraction-log.md`
3. `curriculum/review/northstar-001-teacher-review-checklist.md`
4. This task card with evidence, status and unresolved issues.

## Acceptance criteria and results

- [x] Both standards have official source records with title, edition, issuing authority, date and direct URL.
- [x] Source documents are distinguished from issuing notices and equipment standards.
- [x] The junior-high 2022-05-09 corrected attachment note is preserved.
- [x] The initial currency check is refreshed through 2026-12-12 and includes the 2026 policy watch signal.
- [x] Junior-high and senior-high structures are separately indexed.
- [x] Junior-high number/algebra, geometry, statistics/probability and integrated/practice content are extracted at unit/topic level.
- [x] Senior-high compulsory, selective-compulsory and elective A–E content is extracted at unit/topic level.
- [x] Junior-high and senior-high academic-quality sections are indexed separately.
- [x] Selected cross-stage continuity hypotheses are recorded separately from official requirements.
- [x] Official requirements and analyst interpretations are separated.
- [x] Optional/asterisk-marked content and course-choice status are not silently converted into compulsory content.
- [x] No textbook sequence is treated as the canonical knowledge order.
- [x] Page references and known limitations are documented.
- [x] Independent teacher review package is prepared.
- [x] Independent mathematics-teacher review and sign-off recorded (ktn, Senior Teacher, 2026-12-12; Approved with corrections).

## Current source findings (2026-12-12)

- Junior high: 《义务教育数学课程标准（2022年版）》, 教材〔2022〕2号. The Ministry notice says implementation began in autumn 2022 and explicitly marks the 2022-05-09 mathematics attachment as the version to use.
- Senior high: 《普通高中数学课程标准（2017年版2020年修订）》, 教材〔2020〕3号. The Ministry notice and full mathematics PDF in the Institute resource collection have been verified.
- The Curriculum and Textbook Research Institute's current resource center continues to list the 2022 junior-high edition and the 2017/2020-revised senior-high edition.
- A 2026-12-02 central policy calls for improving curriculum plans and standards, and a 2026-12-03 Institute notice describes experimental research on senior-high mathematics standards. Neither notice itself publishes a replacement mathematics standard. Both are retained as watch items.
- The 2025 JY/T 0653—2025 senior-high mathematics teaching-equipment standard is not a curriculum standard.
- The current inventory is complete at the stated unit/topic-level abstraction for this AI extraction pass. It does not claim every numbered sub-bullet, teaching suggestion or example has been separately atomized.

## Deliverables and evidence

- Source register: `curriculum/sources/curriculum-source-register.md`
- Requirements extraction: `curriculum/requirements-extraction-log.md`
- Independent review checklist: `curriculum/review/northstar-001-teacher-review-checklist.md`
- Official junior-high PDF: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf
- Official senior-high PDF: https://www.ictr.edu.cn/Uploads/File/2025/02/07/3.%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E6%95%B0%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86%EF%BC%882017%E5%B9%B4%E7%89%882020%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89.20250207213419.pdf
- Current junior-high catalog: https://www.ictr.edu.cn/download_center/ywjy.html
- Current senior-high catalog: https://www.ictr.edu.cn/download_center/put.html
- 2026 policy watch item: https://www.moe.gov.cn/jyb_xxgk/moe_1777/moe_1778/202612/t20261202_1460472.html
- 2026 Institute research notice: https://www.ictr.edu.cn/news/gong/detail/6658.html

## Post-review correction status (2026-12-12)

Human review is recorded in `curriculum/review/northstar-001-teacher-review-checklist.md`:
- Reviewer recorded: ktn, Senior Teacher.
- Review date: 2026-12-12.
- Outcome: Approved with corrections.
- The reviewer's stated blockers D-01 and D-03 have been corrected in requirements-extraction-log.md v0.4.
- D-04, D-05, D-06 and D-09 have been checked against the cited official sources and addressed.
- D-02 has been corrected.
- D-08 has been addressed by adding candidate continuity links X-08–X-10.
- D-07 remains open as a low-severity printed-page audit. Its ranges have not been silently edited or marked verified.

The human review is not being represented as unconditional approval. The original review findings and sign-off remain preserved. NORTHSTAR-002 may prepare a draft matrix using the corrected inventory, but it must carry the D-07 caveat and must not promote candidate modules or continuity hypotheses to canonical nodes/edges without the later review gates.

## Exit decision

NORTHSTAR-001's bounded source research, unit/topic-level extraction, recorded human review, and correction pass are complete with one low-severity follow-up (D-07). The task is closed for entry into NORTHSTAR-002 draft coverage-matrix work, not as a claim that every printed page range or every atomic knowledge point has been independently verified. NORTHSTAR-002 must retain the D-07 caveat. Completion does not approve the canonical knowledge graph or expand the quadratic-function V1 boundary.
