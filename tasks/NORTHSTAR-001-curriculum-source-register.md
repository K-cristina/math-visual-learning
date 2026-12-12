# NORTHSTAR-001 — Curriculum Source Register and Requirements Extraction

- Task ID: NORTHSTAR-001
- Status: AI extraction complete — independent mathematics-teacher review pending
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
- [ ] Independent mathematics-teacher review and sign-off completed.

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
- Official junior-high PDF: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582346895190.pdf
- Official senior-high PDF: https://www.ictr.edu.cn/Uploads/File/2025/02/07/3.%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E6%95%B0%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86%EF%BC%882017%E5%B9%B4%E7%89%882020%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89.20250207213419.pdf
- Current junior-high catalog: https://www.ictr.edu.cn/download_center/ywjy.html
- Current senior-high catalog: https://www.ictr.edu.cn/download_center/put.html
- 2026 policy watch item: https://www.moe.gov.cn/jyb_xxgk/moe_1777/moe_1778/202612/t20261202_1460472.html
- 2026 Institute research notice: https://www.ictr.edu.cn/news/gong/detail/6658.html

## Remaining human decision / blocker

Independent mathematics-teacher review has not been performed. Do not fabricate reviewer identity, approval, or sign-off.

The AI extraction deliverables are ready. The task remains open for external review. Before NORTHSTAR-002 freezes the coverage matrix, the project owner must arrange a qualified mathematics/curriculum reviewer to complete the checklist and resolve any blocking issues.

## Exit decision

NORTHSTAR-001's AI research, source registration, unit/topic-level extraction and traceability package are complete. The task is not marked fully closed until independent mathematics-teacher review is recorded. Completion of this task does not automatically complete NORTHSTAR-002 or approve the canonical knowledge graph.
