# DR-005 — Northstar Curriculum Coverage and Knowledge Architecture

- Date: 2026-12-11
- Status: Accepted — approved by project owner on 2026-12-11
- Decision owner: Project owner
- Applies to: Northstar product direction, curriculum model, knowledge architecture, and future MVP planning
- Related decisions: DR-003, DR-004

## 1. Context

Northstar's initial exploration centered on mathematical reasoning and visual explanation, with quadratic functions as the initial V1 topic. The project owner has confirmed a broader product direction:

- Long-term curriculum coverage spans junior-high and senior-high mathematics.
- Senior-high students are the primary target users.
- Junior-high mathematics is both independent learning content and prerequisite knowledge for senior-high topics.
- The curriculum baseline is the current mainland China national mathematics curriculum standards.
- Knowledge is organized independently of textbook editions in a unified knowledge graph, with textbook editions mapped to that graph.

The architecture must support broad coverage without implying that all topics belong in the first release.

## 2. Decision

### 2.1 Product coverage and users

Northstar's long-term curriculum scope covers mathematics across junior high and senior high school. Senior-high students are the primary target users. Junior-high content supports both direct review and prerequisite learning for senior-high mathematics.

This is a product coverage decision, not a commitment to implement every knowledge point in V1.

### 2.2 Curriculum baseline

Use the current mainland China national mathematics curriculum standards as the authoritative curriculum baseline:

- Junior high: Mathematics Curriculum Standards for Compulsory Education (2022 Edition).
- Senior high: Mathematics Curriculum Standards for General Senior High School (2017 Edition, Revised in 2020).

The source register must record the issuing authority, formal title, edition, publication/implementation information, official URL, and verification status. Before freezing a coverage matrix, check whether the Ministry of Education has issued a later replacement or amendment. If a later standard is officially issued, record the change and propose a versioned migration; do not silently overwrite the baseline.

Curriculum standards define curriculum requirements and learning expectations. They are not themselves the canonical mathematical knowledge graph.

### 2.3 Textbook-independent knowledge organization

Build one canonical mathematical knowledge graph independent of textbook editions.

Textbooks are mapping and presentation layers, not the canonical taxonomy. Multiple editions may map to the same canonical knowledge point while presenting it in different sequences, chapters, or levels of detail.

A textbook mapping must never redefine the mathematical identity of a canonical knowledge point.

### 2.4 Knowledge architecture

The model must distinguish, at minimum:

1. Mathematical domains and content areas.
2. Knowledge modules and topics.
3. Atomic knowledge points.
4. Definitions, concepts, properties, theorems, formulas, and conditions.
5. Prerequisite, dependency, equivalence, transformation, and cross-topic relationships.
6. Problem structures and solution strategies.
7. Representations: verbal, symbolic, numerical, tabular, graphical, and geometric.
8. Curriculum-standard mappings.
9. Textbook-edition mappings.
10. Review status and supporting evidence.

A knowledge point is not merely a chapter heading. It must contain sufficient mathematical meaning and relationship data to support retrieval, prerequisite reasoning, explanation generation, and selective visualization.

### 2.5 Knowledge-point metadata

The schema should support the following fields where applicable:

- Stable canonical ID.
- Canonical name, aliases, and terminology.
- Mathematical definition and notation.
- Mathematical objects and scope.
- Core properties, theorems, formulas, and validity conditions.
- Prerequisite and dependent knowledge points.
- Related concepts and cross-topic links.
- Symbolic, numerical, graphical, and geometric representations.
- Transformations, invariants, and equivalent forms.
- Common problem structures and applicable strategies.
- Common or plausible error branches, with evidence labels.
- Suitable visualization forms and their instructional purpose.
- Curriculum-standard references.
- Textbook mappings.
- Grade/stage applicability where supported by sources.
- Review status, reviewer, and evidence references.

Not all fields are mandatory for every entity type. The schema must distinguish required, optional, and type-specific fields.

### 2.6 Separate semantic layers

Keep the following distinct but linked:

- Mathematical knowledge: what the mathematical object or relationship is.
- Curriculum requirement: what the national standard expects students to learn.
- Textbook mapping: where and how an edition presents the knowledge.
- Teaching sequence: when a particular curriculum or textbook introduces it.
- Problem/strategy model: how the knowledge is used in solving a problem.

Mathematical prerequisite relationships must not be inferred solely from textbook chapter order.

### 2.7 Product capability direction

The long-term product architecture should support:

1. Knowledge retrieval and prerequisite reasoning.
2. Mathematical structure analysis.
3. Mathematical strategy selection and reasoning.
4. Number-shape connections and visualization.
5. Structured teaching explanation.

Mathematical correctness must not rely exclusively on language-model self-checking. Deterministic calculation, symbolic verification, and geometry constraints should be delegated to suitable mathematical tools where applicable.

### 2.8 V1 boundary and relationship to DR-004

DR-004 remains authoritative for V1 interaction: one-way mathematical reasoning instruction. V1 does not require student response collection, adaptive tutoring, student profiles, or personalized learning paths.

The current V1 Scope v0.2 explicitly sets quadratic functions as the initial topic boundary. DR-005 does not change that boundary. Cross-domain modules may be used for architecture and capability validation, but they are not automatically V1 release scope.

Any expansion of V1 topic coverage requires a separate scope update and approval.

### 2.9 Coverage versus delivery

Maintain two separate records:

- Long-term curriculum coverage: what Northstar intends to support.
- Version delivery scope: what a specific release implements and has passed review.

A knowledge point appearing in the inventory does not mean it is implemented, mathematically verified, or approved for learner use. Track content coverage, implementation status, and review status separately.

## 3. Consequences

### Positive
- One stable knowledge model can support multiple textbook editions.
- Junior-to-senior prerequisite relationships can be represented explicitly.
- Reasoning and visualization capabilities can be reused across topics.
- Coverage can expand incrementally without redesigning the canonical model for every textbook.

### Risks and trade-offs
- Building a reliable graph requires curriculum and mathematical review.
- Curriculum requirements, textbook order, and mathematical dependencies are not interchangeable.
- A large taxonomy can become unusable if relations lack semantics and evidence.
- Prematurely broad implementation can delay a useful V1.
- Cross-domain generality must be demonstrated, not assumed from a flexible schema.

## 4. Constraints

1. Do not use textbook chapter order as the canonical knowledge graph.
2. Do not treat a topic list as a verified knowledge graph.
3. Do not force visualization where it does not clarify the mathematics.
4. Do not force multiple solution paths.
5. Do not claim correctness without verification.
6. Do not infer that all curriculum content is V1 scope.
7. Preserve DR-004's one-way V1 interaction boundary.
8. Record curriculum source versions and mapping evidence.
9. Preserve the current quadratic-function V1 boundary unless separately changed.

## 5. Follow-up work

1. Establish and verify the official curriculum source register.
2. Extract the junior-high and senior-high curriculum requirements into a traceable inventory.
3. Build the curriculum coverage matrix.
4. Define the canonical knowledge graph schema and relation semantics.
5. Define prerequisite and cross-topic relationship rules.
6. Model representative modules across mathematical domains.
7. Validate reasoning, verification, explanation, and visualization interfaces.
8. Produce a separate MVP scope proposal before broadening release coverage.

## 6. Acceptance criteria

- [ ] Official junior-high and senior-high curriculum sources are registered with edition and source metadata.
- [ ] The source register records the latest-version check and unresolved currency questions.
- [ ] The coverage model separates long-term curriculum coverage from release scope.
- [ ] A textbook-independent canonical knowledge schema is documented.
- [ ] Prerequisite and cross-topic relationships have explicit semantics.
- [ ] Representative modules can be modeled using the same schema.
- [ ] The model is compatible with DR-004.
- [ ] Any change to the current quadratic-function V1 boundary is separately approved.

This decision establishes product direction. It does not claim that the knowledge graph, mathematical capabilities, or learning effectiveness have already been validated.
