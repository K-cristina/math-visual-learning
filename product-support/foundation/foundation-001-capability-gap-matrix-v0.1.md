# Foundation-001-A — Curriculum-to-Capability Gap Matrix

- Version: 0.1
- Date: 2026-12-12
- Status: AI desk analysis; pending independent mathematics-teacher and product/engineering review
- Authority: DR-006
- Task: GitHub Issue #13
- Inputs: curriculum source register v0.4; requirements extraction log v0.4; curriculum coverage matrix v0.2; capability contracts v0.1; Foundation-001 gap audit v0.1
- Scope: junior-high prerequisite stage (grades 7–9) and senior-high compulsory course requirements relevant to the Grade 10 target
- Non-goals: full knowledge graph, textbook sequencing, feature implementation, release approval

## 1. Executive result

The curriculum inventory is sufficiently structured to prioritize candidate vertical slices, but it does **not** establish exact Grade 10 teaching placement. The national junior-high standard groups grades 7–9 as a stage. The senior-high standard groups content by compulsory, selective-compulsory, and elective courses; compulsory content is 8 credits / 144 suggested hours and is not assigned exclusively to Grade 10.

The current product implementation remains a quadratic-function prototype. The six CAP-01–CAP-06 capabilities exist as draft contracts, but the contracts' detailed topic-specific behavior and the code are not yet topic-neutral. No non-quadratic topic can currently be labeled supported.

**Recommendation:** first non-quadratic vertical slice = *function concept and representation*, bounded to:
1. identify the function as a mapping/dependency relation from a supplied rule/table/graph;
2. determine the domain of simple explicitly defined functions under stated constraints;
3. translate between analytic, tabular, and graphical representations for simple functions;
4. explain what each representation reveals and preserve exact conditions.

This is a recommendation for a first technical slice, not a claim that the topic is Grade 10 in every textbook or school.

## 2. Evidence and status vocabulary

- **Official requirement:** requirement summary and page reference from the source-traceable extraction log, checked against the senior-high PDF where noted.
- **Candidate knowledge:** analyst grouping from the extraction log; not a canonical graph entity.
- **Continuity hypothesis:** cross-stage relation X-01–X-10; not an approved prerequisite edge.
- **Implemented:** directly evidenced in the current code audit.
- **Partial:** some behavior exists, but not enough for the complete capability contract.
- **Not evidenced:** no implementation or execution evidence was found in the audit.
- **Not tested:** no executed acceptance test evidence is available. A test definition or static code inspection is not a pass.

## 3. Prioritized curriculum-to-capability matrix

| Priority | Candidate area | Curriculum trace | Representative problem types | CAP-01 input/interpretation | CAP-02 structure | CAP-03 strategy | CAP-04 explanation | CAP-05 representation | CAP-06 validation | Current code status |
|---|---|---|---|---|---|---|---|---|---|---|
| P0 foundation | Algebraic expressions, equations, inequalities | JH-NA-03/04/05, pp.55–57; SH-C-03/04, pp.14–17 | simplify/factor; solve linear or quadratic equations; solve simple inequalities; identify solution set and conditions | Partial: quadratic expression text intake only | Partial: quadratic-only structures | Partial: quadratic-only methods | Partial: quadratic templates | Partial: quadratic graph/formula | Partial: limited deterministic quadratic checks | Quadratic-specific only; no general algebra module |
| P0 foundation | Function concept and representations | JH-NA-06, pp.56–60; SH-C-05, pp.18–20 | decide whether a relation is a function; read mapping/rule; determine simple domain; evaluate f(a); translate table ↔ formula ↔ graph | Not evidenced beyond quadratic expression text | Not evidenced outside quadratic | Not evidenced outside quadratic | Not evidenced outside quadratic | Not evidenced as a general representation system | Not evidenced across general function types | No non-quadratic implementation found |
| P1 topic | Linear/proportional functions and modeling | JH-NA-07, pp.56–60; SH-C-08, pp.22–24 | infer linear rule from points/table; interpret slope/intercept; compare rates; contextual linear model and domain | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | No linear-function module found |
| P1 topic | Exponential/logarithmic functions | SH-C-06, pp.19–21 | compare growth; evaluate; interpret parameters; identify inverse relation; graph behavior | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | No module found |
| P1 topic | Trigonometric functions | JH-GEO-10, pp.68–69; SH-C-07, pp.20–22 | convert angle/radian; unit-circle values; periodicity; graph and parameter changes | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | No module found |
| P1 topic | Plane vectors | SH-C-09, pp.24–26 | vector equality; addition/scalar multiplication; coordinates; dot product; geometric/mechanical applications | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | No module found |
| P1 topic | Introductory solid geometry | JH-GEO-11, p.69; SH-C-11, pp.27–29 | identify solids; spatial line/plane relations; surface area/volume; interpret 2D views | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | No module found |
| P2 topic | Probability and statistics | JH-SP-01/02, pp.73–76; SH-C-12/13, pp.30–33 | sample space; event probability; summarize data; compare distributions; sampling inference | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | No module found |
| P2 process | Modeling and inquiry | JH-IP-01, pp.77–79; SH-C-14, pp.34–35 | formulate variables; select a model; solve; check assumptions; interpret result | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | Not evidenced | No end-to-end modeling workflow found |
| Validation module | Quadratic functions | JH-NA-08, pp.57–60; SH-C-04/05/08, pp.14–24 | vertex/axis/extrema; roots and intersections; sign intervals; contextual quadratic model | Partial: explicit quadratic text input | Partial: quadratic structure | Partial: deterministic strategy | Partial: quadratic explanation templates | Partial: quadratic graph/formula | Partial: selected deterministic checks and tests | Existing validation prototype; not broad V1 coverage |

**Important:** The curriculum page ranges above follow the current extraction log and matrix. The senior-high PDF was opened and its compulsory-course structure and function topic pages were checked. The junior-high PDF could not be opened by the web retrieval path during this run; junior-high page references therefore remain grounded in the repository's source-checked extraction log, not a fresh page-by-page re-read here.

## 4. Six-capability gap assessment

| Capability | Contract intent after DR-006 | Current evidence from Foundation-001 audit | Gap | Required acceptance evidence before claiming broad support |
|---|---|---|---|---|
| CAP-01 — Input and interpretation | Shared input envelope; preserve original problem/version; extract givens, target, objects, constraints, uncertainty; route text/image | UI request and intake are quadratic-specific; declared topic is hard-coded; intake extracts explicit quadratic expressions; no OCR/image pipeline evidenced | No topic-neutral parser or reliable topic routing; image support not evidenced | Text fixtures across each declared topic; exact condition/target extraction; ambiguity/unsupported states; image fixtures only after image pipeline is chosen |
| CAP-02 — Structure analysis | Shared envelope plus typed topic-specific structure modules | QuadraticReasoningData and quadratic analysis only | No common structure interface or non-quadratic analyzers | Per-topic structures, givens vs inferred facts, preconditions, and traceable problem features |
| CAP-03 — Strategy selection | Choose a valid strategy with cues, subgoals, preconditions and limits | DeterministicQuadraticProvider; no general strategy router evidenced | No topic-specific strategy registry; unsupported cases cannot be reliably separated across domains | For each slice, representative problem classes, strategy applicability tests, and negative tests |
| CAP-04 — Explanation generation | Structured learner-facing explanation with justified steps and bounded reusable insight | Quadratic-specific explanation templates | Explanation contract not generalized; no evidence for other topics | Required steps and justifications verified per problem class; no false claims or hidden assumptions |
| CAP-05 — Formula/visual representation | Optional topic-appropriate representation; symbolic/visual consistency | Quadratic graph/formula path only; no general representation registry evidenced | Cannot assume every topic is a graph; no generic mapping from math objects to visual specs | Topic-specific representation tests; consistency checks; omit visuals when not useful |
| CAP-06 — Mathematical validation | Validate fidelity, mathematics, conditions, teaching quality, visual consistency and review status | Some deterministic quadratic calculations and tests; no cross-topic validation pipeline or teacher-review evidence | Validation is not generalized; no release/review evidence across topics | Independent expected answers; boundary/exception tests; documented reviewer and rubric status; no approval on material defects |

## 5. Proposed capability architecture boundary

Do not generalize by adding an ever-growing set of topic-specific regular expressions to the current quadratic intake. Use:

1. **Shared intake envelope:** input kind, original payload reference, locale, declared topic hint, problem version, provenance, uncertainty.
2. **Problem interpretation:** normalized statement, givens, target, mathematical objects, constraints, ambiguity and provenance.
3. **Topic router:** route only to modules whose support contract and tests are declared; otherwise return unsupported/needs-clarification.
4. **Topic module:** typed structure, supported problem classes, strategies, derivation rules, representations, unsupported cases and topic-specific validators.
5. **Shared explanation envelope:** learner-facing steps, justifications, conditions, references and review status.
6. **Validation orchestration:** topic mathematics checks plus shared fidelity, condition, explanation and representation checks.

The shared envelope should be stable; topic-specific mathematical semantics should remain explicit and typed.

## 6. First non-quadratic vertical slice recommendation

### Selected slice: function concept and representation

**Curriculum basis**
- Junior-high continuity: JH-NA-06, function concept and table/graph/expression representations, printed pp.56–60.
- Senior-high compulsory: SH-C-05, function concept, domain, representations, simple piecewise functions and properties, printed pp.18–20.
- Senior-high standard states that function concept is established from junior-high variable dependence and extended using sets and correspondence. It calls for simple domain determination and representation by graph, table, and analytic expression. (The standard does not allocate this unit to Grade 10 specifically.)

**Why this slice first**
- It creates a reusable foundation for linear, exponential, logarithmic, trigonometric and later function families.
- It directly exercises the product's number/shape and representation-conversion value without requiring the full function-family catalogue.
- It is bounded enough to test a shared intake → interpretation → structure → explanation → optional representation → validation path.
- It avoids coupling the first generalization step to a complex new domain such as spatial vectors or statistics.

**Initial supported problem classes**
- F-01: determine whether a finite relation/table satisfies the function condition, where input/output sets are explicit.
- F-02: read a simple function rule and evaluate a requested value.
- F-03: determine the domain of a simple explicit function with elementary stated restrictions (initially restrict to polynomial and simple rational expressions; do not imply all domain cases).
- F-04: translate a simple function among analytic expression, value table, and graph.
- F-05: interpret what a table/graph/rule reveals about a simple function, without expanding to full monotonicity/periodicity analysis.

**Explicit exclusions for this first slice**
- General piecewise-function reasoning beyond simple declared cases.
- Inverse functions, composite functions, advanced parameter problems.
- Full monotonicity, parity, periodicity, extrema, limits or calculus.
- Image/OCR intake unless separately implemented and tested.
- Any inference about an individual learner's misconception.

### Acceptance criteria (proposed, not yet executed)

| ID | Criterion | Minimum evidence |
|---|---|---|
| F-AC-01 | Input fidelity | 20 reviewed text fixtures; all givens, target, relation direction and constraints preserved |
| F-AC-02 | Function classification | 10 relation/table cases including repeated inputs with same/different outputs; exact expected classification |
| F-AC-03 | Evaluation | 10 function-value cases; exact symbolic/numeric result and substitution trace |
| F-AC-04 | Domain | 10 bounded domain cases covering polynomial and simple rational exclusions; exact set/interval and excluded values |
| F-AC-05 | Representation conversion | 10 table/expression/graph cases; plotted points and labels agree with the rule |
| F-AC-06 | Explanation quality | Each fixture explains the decisive relation and justifies transformations; reviewed against current rubric adapted to functions |
| F-AC-07 | Unsupported/ambiguity | Negative fixtures return explicit unsupported or clarification state; no fabricated answer |
| F-AC-08 | Regression | Existing quadratic validation fixtures remain unchanged and pass after integration |
| F-AC-09 | Review status | Record independent mathematics reviewer, date, defects and disposition; no teacher-reviewed/approved label without evidence |

These are proposed engineering acceptance targets. They are not a claim that 60 fixtures already exist or that any tests have passed.

## 7. Knowledge candidates and relationship status

The following are candidate concepts for the first slice, not canonical graph entities:

| Candidate ID | Candidate concept | Source mapping | Type | Relation candidate | Status |
|---|---|---|---|---|---|
| FC-01 | Variable and dependency relation | JH-NA-06 | concept/property | Supports function concept | Candidate; mathematical review pending |
| FC-02 | Function as a mapping/correspondence | SH-C-05 | definition/concept | Extends variable-dependency description | Official senior-high requirement; candidate node |
| FC-03 | Domain | SH-C-05 | concept/property | Domain is part of function specification | Candidate; scope/notation review pending |
| FC-04 | Function value | JH-NA-06 / SH-C-05 | concept/property | Evaluation uses a defined input in the domain | Candidate |
| FC-05 | Table representation | JH-NA-06 / SH-C-05 | representation | Equivalent representation of same function | Candidate |
| FC-06 | Graph representation | JH-NA-06 / SH-C-05 | representation | Equivalent representation of same function | Candidate |
| FC-07 | Analytic representation | JH-NA-06 / SH-C-05 | representation | Equivalent representation of same function | Candidate |
| FC-08 | Representation translation | SH-C-05 | method/problem-structure | Translates among table, graph and rule | Candidate |

No prerequisite edge is approved here. The X-02 continuity link remains a cross-stage hypothesis until NORTHSTAR-004 defines relation semantics and evidence.

## 8. Decisions and unresolved items

| Item | Status | Owner/action |
|---|---|---|
| Grade 10 exact course placement | Unresolved by national standards | Product owner to select textbook edition, regional curriculum, or school teaching plan as mapping authority |
| First slice selection | Recommended, not approved | Product owner approval required before implementation task creation |
| Function-slice exact notation and allowed domain complexity | Open | Mathematics reviewer + engineering |
| Image input | Not evidenced in current code | Separate product/technical decision; no claim of support |
| D-07 page audit state | Conflicting repository metadata: extraction log says complete with three corrections; source register and old matrix say open | Reconcile all records and attach page-level evidence before matrix freeze |
| Independent mathematics review | Not yet recorded for this Foundation-001-A output | Assign reviewer and record review outcome |
| Current implementation | Quadratic-only prototype | No non-quadratic module is supported or release-ready |

## 9. Completion and acceptance status

- [x] Issue #13 inputs inspected.
- [x] Existing junior-high and senior-high requirement inventory mapped into the current coverage view.
- [x] Grade/course placement limitations made explicit.
- [x] Candidate knowledge and continuity relationships separated from official requirements.
- [x] Six capability gaps mapped to implementation evidence.
- [x] First non-quadratic vertical slice recommended with measurable acceptance criteria.
- [ ] Independent mathematics-teacher review.
- [ ] Product-owner approval of first vertical slice.
- [ ] Grade 10 textbook/school mapping selected.
- [ ] D-07 source-artifact reconciliation completed.

**Status: AI desk analysis complete; Issue #13 is not ready to close.** The task's independent review acceptance criterion remains unmet. No code was changed, no tests were run, and no new topic is claimed as implemented.

## References

- DR-006: ../../decisions/DR-006-v1-curriculum-capability-expansion.md
- Curriculum Source Register: ../../curriculum/sources/curriculum-source-register.md
- Requirements Extraction Log: ../../curriculum/requirements-extraction-log.md
- Curriculum Coverage Matrix: ../../curriculum/curriculum-coverage-matrix.md
- Coverage Gaps and Ambiguities: ../../curriculum/coverage-gaps-and-ambiguities.md
- Core Capability Contracts: ../contracts/core-capability-contracts-v0.1.md
- Foundation-001 Gap Audit: ./foundation-001-gap-audit-v0.1.md
- Senior-high official standard PDF: https://www.ictr.edu.cn/Uploads/File/2025/02/07/3.%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E6%95%B0%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86%EF%BC%882017%E5%B9%B4%E7%89%882020%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89.20250207213419.pdf
- Junior-high official standard PDF: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf
