## ADDED Requirements

### Requirement: Component responsibility reference
`skills/vue/vue-core/references/component-responsibility.md` and `skills/react/react-core/references/component-responsibility.md` MUST exist, be linked from their skill's `SKILL.md`, and use the same H2 headings: Core questions, Growth signals, Review criterion, Examples, Framework specifics.

#### Scenario: Both references reachable with matching headings
- GIVEN the vue-core and react-core skills
- WHEN their `SKILL.md` links and the two reference files are read
- THEN each reference MUST be linked from its `SKILL.md` and its relative links MUST resolve
- AND both files MUST contain the five H2 headings in the same order

#### Scenario: React file stays self-contained
- GIVEN the React reference
- WHEN it is checked for links and backticked skill names
- THEN it MUST link only into react, html, or css and MUST NOT name vue, typescript, javascript, or design skills in backticks

### Requirement: Responsibility signals not limits
The component responsibility references MUST frame state owner, boundary, integration points, and behavior check as the core questions, and MUST treat line count and growth only as signals, never as a hard limit.

#### Scenario: Size is a signal
- GIVEN a component that grew several-fold in lines
- WHEN the Growth signals section is applied
- THEN it MUST prompt a review of ownership and integration points
- AND it MUST NOT state a maximum line count

#### Scenario: Examples start from the trigger
- GIVEN the Examples section in either reference
- WHEN a modal or a simple field handler is shown
- THEN it MUST start from the trigger action and the state owner
- AND it MUST NOT convert a watcher into `useEffect`

### Requirement: Review criterion for plans and code
The Review criterion section MUST be applicable to a plan and to a diff, and MUST require that code behind a permanently disabled flag has a recorded reason or a decision to delete it.

#### Scenario: Plan and diff
- GIVEN a feature plan or a code diff
- WHEN the criterion is applied
- THEN it MUST identify which unit owns each piece of state and each side effect

#### Scenario: Constant-false flag
- GIVEN a branch guarded by a constant that is always false
- WHEN the criterion is applied
- THEN the reviewer MUST require a recorded reason or removal of the branch

### Requirement: Extraction motives are reconciled
Hook and composable guidance MUST justify extraction by shared logic or by ownership of state and side effects, and MUST NOT justify it by line count alone; `vue-architecture` MUST NOT state separate numeric thresholds that conflict with the responsibility signals.

#### Scenario: React hook rule
- GIVEN `react-hooks` SKILL.md and `references/custom-hooks.md`
- WHEN the custom hook rule is read
- THEN it MUST allow extraction for state or side-effect ownership
- AND it MUST still reject extraction only to shorten a component

#### Scenario: Vue thresholds
- GIVEN `vue-architecture` SKILL.md
- WHEN splitting and composable extraction rules are read
- THEN they MUST point to the vue-core responsibility reference instead of listing 100, 200, and 500 line thresholds

#### Scenario: No conflicting threshold in references
- GIVEN `vue-architecture/references/component-patterns.md`
- WHEN its anti-pattern table is read
- THEN the god-component row MUST NOT state a numeric line or LOC threshold
- AND it MUST describe the problem as several owners, integration points, or fast growth

### Requirement: Responsibility review check
The `vue-architecture` `references/team-standards.md` review checklist MUST include a Responsibility check asking whether the change added a state owner or integration point to an existing component and whether code behind a permanently off flag is explained or removed. The PR-size rule MUST stay unchanged.

#### Scenario: Checklist item present
- GIVEN `team-standards.md` section "What to Check"
- WHEN the checklist is read
- THEN it MUST contain a Responsibility item covering new owners, integration points, and permanently off flags

#### Scenario: PR-size rule kept
- GIVEN `team-standards.md`
- WHEN the PR-size rule is read
- THEN it MUST still say that PRs over 500 lines should be split

### Requirement: Responsibility guidance is wired from entry points
`vue-core` `SKILL.md` (references list and "Plan component boundaries"), `vue-core` `references/composables.md` "Split Trigger Rules", and `react-core` `SKILL.md` (references list and "Components and props") MUST each link `component-responsibility.md` and name the state owner as the unit to identify.

#### Scenario: Vue entry points link the reference
- GIVEN `vue-core` `SKILL.md` and `references/composables.md`
- WHEN links to `component-responsibility.md` are counted
- THEN `SKILL.md` MUST contain at least two and `composables.md` at least one
- AND the planning bullet MUST ask for the state owner and integration points per component

#### Scenario: React entry points link the reference
- GIVEN `react-core` `SKILL.md`
- WHEN the references list and the "Components and props" rule are read
- THEN both MUST link `component-responsibility.md`
- AND the rule MUST name the state owner
