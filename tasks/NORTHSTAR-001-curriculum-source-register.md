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

- Prefer official Ministry of Education sources and official standard documents.
- Record source URL, formal document title, issuing body, document number where available, publication date, edition, and access/check date.
- Distinguish a standard document from a notice announcing or distributing it.
- A search result or secondary summary is not sufficient evidence for a curriculum requirement.
- If an official later-revision notice is found, pause baseline freeze and record the required decision.
- If no later replacement is found in the checked official sources, state that narrowly; do not claim universal proof that no update exists.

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

- [ ] Both standards have official source records with title, edition, issuing authority, date, and URL.
- [ ] The source document is distinguished from its distribution notice.
- [ ] The currency check is documented with search scope, date, findings, and limitations.
- [ ] Junior-high and senior-high content structures are separately indexed.
- [ ] Each extracted requirement is traceable to a section/page or official source location.
- [ ] Official wording and analyst interpretation are clearly separated.
- [ ] No textbook sequence is treated as the canonical knowledge order.
- [ ] Missing source material, uncertain page references, and review needs are recorded.
- [ ] No unsupported claim of complete curriculum coverage is made.

## Current findings (2026-12-11)

- Junior-high baseline source identified: Mathematics Curriculum Standards for Compulsory Education (2022 Edition), issued by the Ministry of Education under 教材〔2022〕2号; the notice states implementation from the 2022 autumn semester and identifies the mathematics standard attachment.
- Senior-high baseline source identified: Mathematics Curriculum Standards for General Senior High School (2017 Edition, Revised in 2020), distributed under 教材〔2020〕3号.
- The Ministry of Education's 2025 public materials include references to the current senior-high mathematics standard. A 2025 notice about equipment standards is not itself a replacement curriculum standard.
- A December 2025 Ministry response contains broad wording about revising curriculum plans and standards. The checked result does not itself identify a newly issued replacement mathematics standard.
- No formal replacement mathematics standard was confirmed in the official sources checked for this initial pass. This is a bounded search finding, not proof that no later notice exists.
- This first-pass finding is not a complete currentness opinion and does not complete the extraction.

## Current blockers / open questions

1. Confirm whether a later official junior-high or senior-high mathematics curriculum standard has been formally issued by 2026-12-11.
2. Obtain and inspect the full official senior-high mathematics standard attachment, not only the distribution notice.
3. Capture stable page/section references for the detailed content requirements.
4. Confirm whether local curriculum implementation requirements need a separate regional mapping layer; do not mix them into the national baseline.

## Exit decision

NORTHSTAR-001 is complete only after the source register and extraction index pass a traceability review. Completion does not automatically complete NORTHSTAR-002 or approve the knowledge graph.
