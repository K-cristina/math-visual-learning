# Curriculum Requirements Extraction Log

- Version: 0.4
- Date: 2026-12-12
- Status: AI extraction and correction pass complete; human review recorded as Approved with corrections; D-07 printed-page audit completed with three range corrections; all logged defects resolved.
- Related task: NORTHSTAR-001
- Source register: [Curriculum Source Register](./sources/curriculum-source-register.md)

## Purpose and method

This log converts the official junior-high and senior-high mathematics standards into a traceable, first-pass requirement inventory. It is a curriculum-requirement index, not the canonical knowledge graph and not a complete atomic knowledge-point catalogue.

For each record:
- The source reference identifies the official curriculum statement.
- The summary is a concise paraphrase, not a verbatim reproduction.
- Candidate knowledge modules are analyst interpretations, not official taxonomy.
- Optional or asterisk-marked content retains its optional status.
- Printed page numbers refer to the page numbers printed in the standard, not the PDF viewer's page counter.

## Record schema

| Field | Meaning |
|---|---|
| Requirement ID | Stable source requirement ID |
| Source ID | Standard version identifier |
| Stage/course | Junior-high fourth stage, senior-high compulsory/selective compulsory/elective |
| Domain/topic | Official domain, theme, or unit |
| Section/page | Standard section and printed page |
| Requirement type | Content requirement, academic quality, curriculum structure, or implementation guidance |
| Faithful summary | Concise summary of the source requirement |
| Candidate interpretation | Analyst-derived candidate knowledge module or graph node grouping; each semicolon-delimited item is type-tagged below and remains provisional until NORTHSTAR-003 review |
| Status | Source-extracted; teacher review pending |
| Notes | Optional status, course choice, page or interpretation caveat |

## Candidate-module typing and granularity (v0.4)

The candidate-module cells below now carry an explicit entity-type tag. These are analyst-derived candidates, not official curriculum taxonomy and not accepted canonical graph nodes.

Allowed type tags:
- `[domain]`: broad mathematical content area; never an atomic knowledge-point node.
- `[concept]`: mathematical object or idea (e.g. rational number, function, vector).
- `[definition]`: a formal definition or criterion that should be represented independently where meaningful.
- `[property]`: a characteristic, invariant, relation, or behavior of an object.
- `[theorem]`: a proved mathematical statement, including its converse as a separate candidate.
- `[formula]`: a computational or symbolic identity/rule.
- `[method]`: a reusable mathematical procedure or proof technique.
- `[representation]`: a verbal, symbolic, numerical, tabular, graphical, or geometric form.
- `[problem-structure]`: a recurring mathematical relation or task structure.
- `[process]`: modeling, investigation, or data workflow.
- `[outcome]`: academic-quality or competency descriptor, not a knowledge point.
- `[curriculum-mapping]`: course, examination, or school mapping metadata, not a mathematical node.

Granularity rule: one candidate item should identify one independently reviewable mathematical object, statement, property, formula, method, or representation. Compound phrases are split into separate items where possible (for example, mean / median / mode; theorem / converse). Broad domains and processes remain tagged as such and must not be mistaken for atomic nodes. Candidate items are not canonical until definitions, scope, validity conditions, and source mappings are reviewed in NORTHSTAR-003.

## A. Junior-high mathematics — 《义务教育数学课程标准（2022年版）》

The standard identifies the junior-high fourth stage as grades 7–9 under the six-three school system. Its four curriculum content domains are number and algebra, figures and geometry, statistics and probability, and integrated and practice. The junior-high content begins on printed page 53. Academic quality is specified separately on pages 80–83.

### A1. Number and algebra

| Requirement ID | Official topic / section | Printed page(s) | Faithful summary | Candidate knowledge modules (typed; provisional atomic candidates) |
|---|---|---:|---|---|
| JH-NA-01 | Number and expressions — rational numbers | 53–54 | Understand negative and rational numbers, number-line representation, ordering, opposites, absolute value, powers, and rational-number operations/laws. | [property] Rational numbers; [representation] number line; [property] order; [concept] absolute value; [concept] exponentiation; [method] operation laws |
| JH-NA-02 | Number and expressions — real numbers and radicals | 54–55 | Understand irrational and real numbers, their number-line representation and order; square/cube roots; approximation; calculator use; basic radical operations. | [concept] Real-number system; [property] irrational numbers; [concept] roots; [concept] approximation; [concept] radicals |
| JH-NA-03 | Number and expressions — algebraic expressions | 55–56 | Use letters to represent quantities and relationships; understand algebraic expressions, operations, identities and factorization in the prescribed scope. | [concept] Algebraic expressions; [method] polynomial operations; [theorem] identities; [method] factorization |
| JH-NA-04 | Equations and inequalities — equations | 56–57 | Understand equations as expressions of quantitative equality; solve linear equations and systems, and quadratic equations in the required scope; use the discriminant to determine real-root existence/equality and understand the root–coefficient relationship; interpret solutions in context. Simple three-variable linear systems are marked optional (*), not a common examination requirement. | [concept] Linear equations; [concept] systems; [concept] quadratic equations; [property] roots and solution sets; [concept] quadratic discriminant; [concept] root–coefficient relationship; [curriculum-mapping] optional simple three-variable linear systems |
| JH-NA-05 | Equations and inequalities — inequalities | 56–57 | Understand inequality relations and properties; solve linear inequalities and systems; represent solution sets appropriately. | [concept] Inequalities; [theorem] inequality laws; [property] solution intervals; [concept] systems of inequalities |
| JH-NA-06 | Functions — function concept and representations | 56–60 | Understand variables and functional dependence; express relationships using tables, graphs, and expressions; connect representations and interpret simple real contexts. | [concept] Function concept; [property] domain/range candidates; [representation] tables; [representation] graphs; [representation] symbolic forms |
| JH-NA-07 | Functions — linear and proportional relationships | 56–60 | Model proportional, direct/linear relationships, determine expressions from conditions, interpret graphs and use them in simple contexts. | [concept] Proportionality; [concept] linear functions; [property] slope/intercept candidates; [process] linear modeling |
| JH-NA-08 | Functions — quadratic functions | 57–60 | Interpret quadratic functions in context; draw graphs; use coefficient effects on graph shape and symmetry axis; determine extrema and related input; connect quadratic functions with quadratic equations and approximate roots graphically. | [concept] Quadratic function; [property] vertex; [property] symmetry axis; [concept] opening/shape; [property] extrema; [representation] graph-equation relation |
| JH-NA-09 | Functions — inverse-proportional functions | 57–60 | Interpret inverse-proportional relationships; determine expressions; graph and compare sign-dependent graph behavior; solve simple contextual problems. | [concept] Inverse-proportional function; [representation] hyperbola graph; [property] parameter sign; [process] modeling |

### A2. Figures and geometry

The standard groups junior-high geometry into figure properties, figure transformations, and figures with coordinates. It explicitly emphasizes deduction/proof, motion/invariants, measurement, and coordinate methods.

| Requirement ID | Official topic / section | Printed page(s) | Faithful summary | Candidate knowledge modules |
|---|---|---:|---|---|
| JH-GEO-01 | Figure properties — points, lines, planes, angles | 62–63 | Abstract geometric objects from models; compare and combine segments; use basic facts about lines and shortest paths; measure distances and angles; perform specified ruler-and-compass constructions. | [concept] Basic geometric objects; [concept] segment; [property] distance; [property] angle; [method] constructions |
| JH-GEO-02 | Figure properties — intersecting and parallel lines | 63–64 | Understand angle relationships formed by intersecting lines and transversals; identify and reason about parallel-line properties and conditions. | [property] Angle pairs; [theorem] parallel-line criteria; [concept] transversal relations |
| JH-GEO-03 | Figure properties — triangles | 64–66 | Study triangle elements, angle sum, side inequalities, congruence, angle/segment bisectors, special triangles and their properties; explore the Pythagorean theorem and its converse and apply them in simple contexts; develop proof methods. | [property] Triangle geometry; [theorem] congruence; [property] triangle inequalities; [property] special triangles; [theorem] Pythagorean theorem; [theorem] converse of Pythagorean theorem; [method] geometric proof |
| JH-GEO-04 | Figure properties — quadrilaterals | 65–66 | Study parallelograms and special quadrilaterals, their definitions, properties, conditions and relationships. | [concept] Parallelogram; [property] rectangle; [concept] rhombus; [concept] square; [concept] quadrilateral hierarchy |
| JH-GEO-05 | Figure properties — circles | 66–67 | Study circle elements, angles, chords, tangents and related properties/theorems within the prescribed scope. | [concept] Circle; [concept] chord; [concept] arc; [property] central/inscribed angles; [concept] tangent relations |
| JH-GEO-06 | Figure properties — geometric reasoning and proof | 66–67 | Understand definitions, basic facts, theorem statements, conditions and conclusions; use direct proof, counterexamples and introductory contradiction reasoning as specified. | [concept] Axiomatic structure; [method] proof patterns; [method] counterexamples; [theorem] implication |
| JH-GEO-07 | Figure transformations — axial symmetry | 67–68 | Understand axial symmetry and corresponding-point properties; construct symmetric images; recognize symmetry in common figures. | [concept] Reflection; [concept] axis of symmetry; [property] invariant distances/angles |
| JH-GEO-08 | Figure transformations — rotation and central symmetry | 67–68 | Understand rotation and central symmetry, corresponding-point relations and common symmetric figures. | [concept] Rotation; [concept] center; [property] angle; [concept] central symmetry |
| JH-GEO-09 | Figure transformations — translation | 68 | Understand translation and its invariants; use translations in simple constructions/designs. | [concept] Translation; [concept] displacement vector candidate; [property] invariant lengths/directions |
| JH-GEO-10 | Figure transformations — similarity | 68–69 | Understand ratios, similar figures and similarity criteria/properties; use similarity in contextual problems; introduce acute-angle trigonometric ratios and solve right triangles. | [property] Ratio; [concept] similarity; [concept] scale factor; [property] similar triangles; [property] right-triangle trigonometry |
| JH-GEO-11 | Figure transformations — projections and views | 69 | Understand central/parallel projection, draw and interpret principal views, and use simple net/expanded-surface representations. | [process] Projection; [representation] orthographic views; [concept] solids; [representation] nets |
| JH-GEO-12 | Figures and coordinates — position and coordinates | 69–70 | Use the Cartesian coordinate plane to locate points and describe positions; select coordinates for simple figures and real contexts. | [representation] Cartesian plane; [representation] coordinates; [concept] location; [process] coordinate modeling |
| JH-GEO-13 | Figures and coordinates — transformations and coordinates | 69–72 | Express simple figure transformations and properties through coordinates; connect geometric intuition and algebraic representation. | [representation] Coordinate transformations; [concept] algebraic geometry; [representation] numerical/visual representation links |

### A3. Statistics and probability

| Requirement ID | Official topic / section | Printed page(s) | Faithful summary | Candidate knowledge modules |
|---|---|---:|---|---|
| JH-SP-01 | Data collection and analysis | 73–75 | Understand the need for sampling; collect, organize, describe and analyze data; use statistical charts and measures of center/spread; calculate quartiles and understand their relationship to box plots; interpret samples and populations; explain results and make simple judgments/predictions. | [process] Sampling; [process] data lifecycle; [property] mean; [property] median; [property] mode; [property] variance; [property] frequency; [concept] histograms; [concept] quartiles; [concept] box plots |
| JH-SP-02 | Random events and probability | 75–76 | Understand random events and probability through experiments and contexts; compare likelihood and calculate probability in the prescribed simple settings. | [concept] Random experiment; [concept] event; [concept] probability; [property] empirical frequency |

### A4. Integrated and practice

| Requirement ID | Official topic / section | Printed page(s) | Faithful summary | Candidate knowledge modules |
|---|---|---:|---|---|
| JH-IP-01 | Integrated and practice themes / project learning | 77–79 | Use mathematical and cross-disciplinary knowledge to formulate, investigate, model, solve and evaluate contextual problems; undertake thematic or project-based activities. | [process] Modeling task; [property] multi-domain problem; [process] investigation; [process] project workflow |

### A5. Junior-high academic quality

| Requirement ID | Official section | Printed page(s) | Faithful summary | Product interpretation |
|---|---|---:|---|---|
| JH-AQ-01 | Academic quality meaning and dimensions | 80–81 | Academic quality describes stage-level achievement in relation to core competencies and curriculum content; it is relevant to learning, teaching, materials and assessment. | [outcome] Store as stage-level outcome/quality descriptors, not atomic mathematical knowledge |
| JH-AQ-02 | Fourth stage (grades 7–9) achievement description | 81–83 | Learners abstract number/expression, equation/inequality and function concepts; operate and explain results; reason about figure properties and transformations; use geometric proof; analyze data/probability; integrate knowledge to solve contextual problems and communicate mathematically. | [curriculum-mapping] Map to competency/outcome tags and assessment evidence; [concept] do not convert into content nodes without interpretation |

## B. Senior-high mathematics — 《普通高中数学课程标准（2017年版2020年修订）》

The standard separates compulsory, selective compulsory and elective courses. It identifies four recurring content lines: functions; geometry and algebra; probability and statistics; mathematical modeling and inquiry. Mathematics culture is integrated across the curriculum.

### B1. Course structure and status

| Requirement ID | Official section | Printed page(s) | Faithful summary | Product interpretation |
|---|---|---:|---|---|
| SH-STR-01 | Course structure | 9–12 | Three course types: compulsory, selective compulsory, elective. The first two provide common/selected academic pathways; elective courses support interests and future directions. | [curriculum-mapping] Curriculum mapping must preserve course type and choice status |
| SH-STR-02 | Compulsory course | 13–35 | 8 credits / 144 suggested class hours; provides common foundation and is included in graduation academic assessment and Gaokao requirements. | [curriculum-mapping] Core national senior-high curriculum layer |
| SH-STR-03 | Selective compulsory course | 36–49 | 6 credits; selected according to student development and higher-education examination pathways; also included in Gaokao requirements. | [outcome] Advanced/selection layer; [concept] not identical to universal compulsory content |
| SH-STR-04 | Elective course | 50–73 | School-selected, student-chosen A–E categories; supports interests and future directions. | [curriculum-mapping] Optional extension layer; [concept] do not present as universal required content |

### B2. Compulsory courses

| Requirement ID | Official topic / section | Printed page(s) | Faithful summary | Candidate knowledge modules |
|---|---|---:|---|---|
| SH-C-01 | Preparatory knowledge — sets | 14–16 | Set concepts, representation, membership, inclusion/equality, and operations provide a language for mathematical objects. | [concept] Set theory; [concept] notation; [method] operations; [representation] Venn representation |
| SH-C-02 | Preparatory knowledge — common logical language | 14–17 | Use propositions and common logical expressions to state, reason and communicate mathematically. | [concept] Propositions; [concept] quantifiers; [theorem] implication; [concept] necessary/sufficient conditions |
| SH-C-03 | Preparatory knowledge — equality and inequality | 14–17 | Understand equality/inequality relations and properties; express and transform relations correctly. | [property] Equation/inequality properties; [property] equivalence transformations |
| SH-C-04 | Preparatory knowledge — quadratic equations/inequalities from functions | 14–17 | Interpret quadratic equation roots and quadratic inequality solution sets through the associated quadratic-function graph. | [concept] Function zeroes; [property] root count; [property] sign chart; [property] function-equation-inequality links |
| SH-C-05 | Function concept and properties | 18–20 | Understand functions through dependence and mapping; analyze domain/range, monotonicity, extrema, parity and periodicity in the prescribed scope; translate representations. | [concept] Function abstraction; [property] properties; [representation] graph/analytical/table representations |
| SH-C-06 | Power, exponential and logarithmic functions | 19–21 | Study power/exponential/logarithmic functions, exponent/logarithm laws, graphs, properties and inverse-function relationship. | [concept] Power functions; [concept] exponentials; [concept] logarithms; [concept] inverse functions |
| SH-C-07 | Trigonometric functions | 20–22 | Use angles/radians and the unit circle to define trigonometric functions; analyze graphs and periodicity, parity, monotonicity and extrema; use identities and transformations. | [concept] Radian measure; [concept] unit circle; [concept] sine/cosine/tangent; [theorem] identities; [representation] parameterized graphs |
| SH-C-08 | Function applications | 22–24 | Model real-world variable relationships using functions; use functions to interpret equations/inequalities and solve contextual problems. | [process] Function modeling; [concept] parameter interpretation; [method] equation solving by functions |
| SH-C-09 | Plane vectors and applications | 24–26 | Define and operate on plane vectors; use coordinates and inner products; apply vectors to geometry, mechanics and triangle-solving contexts. | [concept] Vectors; [representation] coordinates; [concept] dot product; [method] vector proof; [concept] sine/cosine rules |
| SH-C-10 | Complex numbers | 26–27 | Understand complex numbers as an extension of number systems; represent, operate on and interpret them geometrically. | [representation] Complex plane; [concept] algebraic form; [method] operations; [property] geometric meaning |
| SH-C-11 | Introductory solid geometry | 27–29 | Represent solids; study point-line-plane relations, parallelism/perpendicularity, geometric reasoning, surface area and volume. | [concept] Solids; [concept] spatial relations; [method] proof; [concept] 3D visualization; [method] measurement |
| SH-C-12 | Probability | 30–31 | Study sample spaces, random events, classical probability, event operations, independence and probability rules. | [concept] Sample space; [concept] event algebra; [concept] classical probability; [property] independence |
| SH-C-13 | Statistics | 31–33 | Collect and analyze data; use samples to estimate populations; describe distributions and statistical characteristics; interpret results. | [concept] Data analysis; [process] sampling; [property] distribution; [concept] center/spread; [concept] statistical inference |
| SH-C-14 | Modeling and inquiry activities | 34–35 | Complete a mathematical modeling or inquiry project through problem selection, research, analysis, solution and presentation. | [process] Modeling lifecycle; [process] inquiry; [concept] evidence-based report |

### B3. Selective compulsory courses

| Requirement ID | Official topic / section | Printed page(s) | Faithful summary | Candidate knowledge modules |
|---|---|---:|---|---|
| SH-SC-01 | Sequences | 36–38 | Study sequence concepts and representations; arithmetic/geometric sequences, general terms and partial sums; relate sequences to linear/exponential functions; mathematical induction is marked with an asterisk (*) as optional content. | [concept] Sequences; [concept] arithmetic/geometric progression; [concept] recursion; [concept] summation; [curriculum-mapping] mathematical induction [optional *] |
| SH-SC-02 | Derivatives and applications | 38–40 | Introduce derivative through instantaneous rate of change and limits; compute basic derivatives; use derivatives to study monotonicity, extrema and optimization in the stated scope. | [concept] Limit intuition; [concept] derivative; [concept] derivative rules; [property] monotonicity; [property] extrema; [method] optimization |
| SH-SC-03 | Spatial vectors and solid geometry | 41–43 | Extend vectors to three dimensions; use spatial coordinates and vector operations to analyze spatial position and metric relations. | [concept] Spatial vectors; [representation] 3D coordinates; [concept] line/plane; [property] angle/distance |
| SH-SC-04 | Plane analytic geometry | 42–44 | Establish equations for lines, circles and conic sections; connect geometric loci and algebraic equations; analyze conic properties and applications. | [concept] Line; [concept] circle; [concept] ellipse; [concept] parabola; [concept] hyperbola; [concept] locus-equation translation |
| SH-SC-05 | Counting principles | 45–46 | Use addition and multiplication principles, permutations, combinations and binomial theorem to solve counting problems. | [concept] Counting; [concept] permutations; [concept] combinations; [theorem] binomial theorem |
| SH-SC-06 | Probability | 46–48 | Study conditional probability, independence, discrete random variables/distributions, Bernoulli trials, binomial/hypergeometric and normal distributions. | [concept] Conditional probability; [concept] random variables; [property] distributions; [property] expectation/variance |
| SH-SC-07 | Statistics | 47–48 | Study paired-data correlation, linear regression and contingency-table independence testing. | [concept] Correlation; [concept] linear regression; [representation] contingency tables; [property] independence test |
| SH-SC-08 | Modeling and inquiry activities | 49 | Complete a research project extending or deepening compulsory-course modeling/inquiry work. | [process] Extended modeling; [process] mathematical investigation |

### B4. Elective courses

Elective courses are school-selected and student-chosen. They must not be treated as universal compulsory curriculum. The five categories and their main topic families are:

| Requirement ID | Course category | Printed page(s) | Official topic families | Product mapping note |
|---|---|---:|---|---|
| SH-E-01 | A — Mathematics/science-oriented | 50–56 | Calculus; spatial vectors and algebra; probability and statistics. | [outcome] Advanced extension for mathematics, physics, computing and related pathways |
| SH-E-02 | B — Economics, society and selected STEM | 56–62 | Calculus; spatial vectors and algebra; applied statistics; models. | [process] Applied quantitative and modeling extensions |
| SH-E-03 | C — Humanities-oriented | 63–68 | Introductory logical reasoning; mathematical models; social survey and data analysis. | [process] Logic, modeling and data-literacy extensions |
| SH-E-04 | D — Sports and arts-oriented | 68–70 | Mathematics in aesthetics, music, visual arts and sports. | [concept] Contextual/application modules |
| SH-E-05 | E — School-developed and university-preparatory | 70–73 | Extension topics, everyday mathematics, local characteristic courses, and university preparation such as calculus, analytic geometry/linear algebra, probability/statistics. | [concept] Variable catalog; [curriculum-mapping] requires separate provider/school and edition mapping |

### B5. Senior-high academic quality and implementation

| Requirement ID | Official section | Printed page(s) | Faithful summary | Product interpretation |
|---|---|---:|---|---|
| SH-AQ-01 | Academic quality meaning | 74 | Academic quality describes achievement by integrating subject core competencies and curriculum content. | [outcome] Outcome framework, not a knowledge-point taxonomy |
| SH-AQ-02 | Academic quality levels | 74–78 | Six core competencies are described through levels and performance dimensions; levels characterize integrated mathematical achievement. | [curriculum-mapping] Map assessment outcomes to competencies/levels only after detailed rubric design |
| SH-AQ-03 | Relationship to examination and evaluation | 78–79 | Academic quality levels inform student learning, teacher instruction, materials, academic assessment and examination design. | [curriculum-mapping] Preserve assessment context and course-type scope |
| SH-IMP-01 | Teaching and evaluation recommendations | 80–87 | Guidance for teaching, learning, evaluation, mathematical modeling, use of technology and competency-oriented instruction. | [outcome] Teaching/experience layer; [concept] do not automatically convert into atomic knowledge |
| SH-IMP-02 | Examination and college entrance examination recommendations | 88–89 | Guidance for assessment and examination item design. | [curriculum-mapping] Assessment mapping layer |
| SH-IMP-03 | Textbook development recommendations | 90–94 | Guidance for content selection, sequencing, presentation and materials. | [curriculum-mapping] Textbook mapping metadata, not canonical graph order |
| SH-IMP-04 | Local and school implementation | 95–99 | Guidance for local and school curriculum implementation. | [curriculum-mapping] Separate regional/school mapping layer |

## C. Cross-stage continuity signals (analyst synthesis)

These are evidence-backed candidate mappings, not approved prerequisite edges. NORTHSTAR-004 must define and review the relationship semantics.

| Link ID | Junior-high source | Senior-high source | Continuity hypothesis | Evidence / caveat |
|---|---|---|---|---|
| X-01 | Real numbers, algebraic expressions, equations/inequalities (pp. 53–57) | Sets, logic, equality/inequality and quadratic relations from functions (pp. 14–17) | Algebraic operations and equation solving are extended into more abstract set/logical language and function-based reasoning. | Candidate cross-stage relationship; not a one-to-one mapping |
| X-02 | Linear/quadratic/inverse-proportional functions and graphs (pp. 56–60) | Function concepts, properties, elementary function families and applications (pp. 18–24) | Junior-high function representations and properties form foundations for formal function abstraction and analysis. | Strong curriculum continuity; exact prerequisites require review |
| X-03 | Quadratic function and relation to quadratic equations (p. 57; detailed content section p. 60) | Function viewpoint of quadratic equations and inequalities (pp. 14–17); function properties (pp. 18–24) | Graph-zero/sign/solution reasoning is deepened in senior high. | Explicit standard-level bridge |
| X-04 | Similarity and acute-angle trigonometric ratios (pp. 68–69) | Unit-circle trigonometric functions, radian measure and periodic properties (pp. 20–22) | Right-triangle ratios are generalized to functions over angles and the unit circle. | Explicit conceptual progression; formal graph edge requires review |
| X-05 | Coordinate plane and coordinate description of figures (pp. 69–72) | Plane vectors, spatial vectors and analytic geometry (pp. 24–27, 41–45) | Coordinate representations are extended from plane location to algebraic/geometric methods and 3D spaces. | Candidate progression, not simple prerequisite equivalence |
| X-06 | Data collection, statistical charts, center/spread and probability (pp. 73–76) | Sampling, probability, random variables, distributions, regression and inference (pp. 30–33, 46–49) | Descriptive statistics and elementary probability deepen into probability models and statistical inference. | Preserve differences in scope and course category |
| X-07 | Geometric proof and reasoning (pp. 63–67) | Formal reasoning, vectors and analytic geometry (pp. 14–17, 41–45) | Proof and logical argument develop into more abstract and algebraic proof methods. | Competency progression rather than a single knowledge dependency |
| X-08 | Pythagorean theorem and its converse (junior-high figure properties, printed p. 66) | Spatial coordinate distance, vector magnitude and analytic geometry (senior-high selective compulsory, printed pp. 41–45) | Right-triangle metric reasoning is reused and generalized in coordinate and vector methods. | Candidate conceptual continuity; do not assert a direct prerequisite edge without relation-level review |
| X-09 | Factorization and algebraic identities (junior-high number and algebra, printed pp. 55–56) | Rational/algebraic transformations and binomial theorem in senior-high functions/counting contexts | Algebraic decomposition and identity transformations support later symbolic manipulation. | Broad cross-topic bridge; identify exact target nodes and scope before creating edges |
| X-10 | Quadratic discriminant and root–coefficient relationship (junior-high equations, printed p. 56) | Quadratic-function graph, root count and sign reasoning (senior-high compulsory, printed pp. 14–17) | Algebraic conditions on roots connect to graph intersections and function-based equation/inequality interpretation. | Standard-supported conceptual bridge; Vieta/root–coefficient relation is required in the 2022 junior-high standard, but graph-edge semantics remain to be reviewed |

## D. Extraction completeness and limitations

### Coverage completed in this pass

- [x] Junior-high official structure and all four content domains indexed.
- [x] Junior-high number/algebra topics extracted at unit/topic level.
- [x] Junior-high geometry properties, transformations, and coordinate themes extracted.
- [x] Junior-high statistics/probability and integrated-practice requirements extracted.
- [x] Junior-high fourth-stage academic-quality description indexed.
- [x] Senior-high course structure and course-type status recorded.
- [x] Senior-high compulsory content themes and units indexed.
- [x] Senior-high selective-compulsory content themes and units indexed.
- [x] Senior-high elective A–E category structure and topic families indexed.
- [x] Senior-high academic-quality and implementation sections indexed.
- [x] Cross-stage continuity hypotheses recorded separately from official requirements.
- [x] Optional/asterisk-marked content flagged for preservation.

### Limitations and items not claimed as complete

1. The tables are a structured curriculum-requirement inventory at unit/topic level. They do not reproduce every numbered sub-requirement, teaching prompt, example, or assessment indicator verbatim.
2. Some page ranges span a topic or course block; the exact page for every individual numbered bullet has not been normalized into its own row.
3. Elective A–E categories are indexed by topic family; individual elective subtopic detail is not exhaustively atomized.
4. The standards use different stage/course structures. Grade-level mapping must not be invented where the standard only specifies a stage or course.
5. The curriculum standards are copyrighted works. This log uses concise summaries and citations, not a wholesale reproduction.
6. All candidate knowledge modules and cross-stage relationships require mathematical and curriculum expert review before becoming accepted canonical graph nodes or edges.
7. No student learning effectiveness, teaching quality, or MVP suitability is established by curriculum extraction.

## E. Source and page verification

Primary PDFs:
- Junior high: https://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220510531636118932.pdf
- Senior high: https://www.ictr.edu.cn/Uploads/File/2025/02/07/3.%E6%99%AE%E9%80%9A%E9%AB%98%E4%B8%AD%E6%95%B0%E5%AD%A6%E8%AF%BE%E7%A8%8B%E6%A0%87%E5%87%86%EF%BC%882017%E5%B9%B4%E7%89%882020%E5%B9%B4%E4%BF%AE%E8%AE%A2%EF%BC%89.20250207213419.pdf

Important page anchors:
- Junior-high contents structure: pp. 53–79; academic quality pp. 80–83; implementation pp. 84–98.
- Senior-high compulsory: pp. 13–35; selective compulsory: pp. 36–49; electives: pp. 50–73; academic quality: pp. 74–79; implementation: pp. 80–99.

## F. Independent review checklist

A mathematics teacher/curriculum reviewer should verify:
- The summaries do not omit or alter any required learning expectation.
- Course type and optional status are correctly preserved.
- Stage/course placement is accurate.
- Page references correspond to the printed page numbers.
- Candidate knowledge modules are appropriately atomic for later modeling.
- Cross-stage continuity hypotheses are mathematically sound and not mistaken for formal prerequisite edges.

Review template: [NORTHSTAR-001 Teacher Review Checklist](./review/northstar-001-teacher-review-checklist.md)

## Post-review correction status (2026-12-12)

- D-01 — Resolved in this inventory: Pythagorean theorem and its converse are now explicit under JH-GEO-03; candidate cross-stage link X-08 added.
- D-02 — Resolved: SH-E-05 wording corrected to "local characteristic courses".
- D-03 — Resolved for this bounded inventory pass: every candidate-module cell now carries a type tag; compound examples were split where practical; broad domains/processes/outcomes are explicitly non-atomic. Canonical IDs, complete atomic decomposition, and graph schema remain NORTHSTAR-003 work.
- D-04 — Resolved: the official senior-high standard marks mathematical induction with an asterisk in the sequences content; retain it as optional, not compulsory.
- D-05 — Resolved: the official junior-high standard explicitly requires calculating quartiles and understanding their relationship to box plots in the fourth stage. The same standard marks simple three-variable linear systems with an asterisk; preserve that as optional. The source's asterisk note states such content is not an examination requirement.
- D-06 — Resolved: the official junior-high standard explicitly requires using the quadratic discriminant and understanding the relationship between roots and coefficients. Both are now explicit in JH-NA-04.
- D-07 — Resolved (targeted printed-page audit completed 2026-12-12; human-verified against the official senior-high standard PDF). The reported overlaps SH-SC-03/04 and SH-SC-06/07 are genuine and intentional: each theme uses a three-column structure (【内容要求】/【教学提示】/【学业要求】) whose sections span shared printed pages. Three page ranges were corrected after page-by-page verification: SH-SC-04 42–45 → 42–44 (p. 45 begins theme 3), SH-SC-05 46–47 → 45–46 (content requirement starts on p. 45), SH-SC-07 47–49 → 47–48 (p. 49 begins theme 4). Evidence record: `curriculum/review/northstar-002-teacher-review-d07-and-coverage.md`; local verification artifacts: `audit/sh-content.md`.
- D-08 — Resolved as an inventory omission: candidate continuity links X-08 to X-10 added. They remain hypotheses, not approved prerequisite edges.
- D-09 — Resolved for URL authenticity/content: the 2026-12-02 policy is accessible on the Ministry site and explicitly calls for improving curriculum plans/standards and twelve-year integrated design; the 2026-12-03 Institute notice is accessible and describes a research/training activity, not publication of a replacement standard. Both remain policy watch items, not replacement standards.

## Status

AI extraction, the human-review record, and the bounded correction pass are complete. The review outcome remains "Approved with corrections"; the two high-severity blockers D-01 and D-03 and the source-dependent checks D-04, D-05, D-06 and D-09 have been addressed in this version. D-07 has been resolved by a targeted printed-page audit, with three page-range corrections recorded above (SH-SC-04, SH-SC-05, SH-SC-07) and the remaining overlaps explained by the standard's three-column topic structure. This inventory may be used to prepare NORTHSTAR-002's draft coverage matrix, but the matrix must not treat candidate modules or X-08–X-10 as accepted canonical nodes or prerequisite edges. This log is not an exhaustive atomic knowledge-point catalogue.
