## Context

Skills are published markdown. Constraints: React skills link only to react/html/css and must not backtick vue/typescript/javascript/design skill names (`test/react-skills.test.mjs`); every reference must be linked from its `SKILL.md`; the default preset contains `vue-core` but not `vue-architecture` (manual-only). Hence one shared file is impossible; the stack-neutral core is duplicated in two short files.

## Decisions

1. **Placement.** `skills/vue/vue-core/references/component-responsibility.md` and `skills/react/react-core/references/component-responsibility.md`. React uses `react-core` (components), not `react-hooks`. Both are linked from their `SKILL.md` references list and Plan/Components rule.
2. **Identical H2 headings** in both files, in this order: `## Core questions`, `## Growth signals`, `## Review criterion`, `## Examples`, `## Framework specifics`.
   - Core questions: who owns the state; where is the boundary (props/events vs hook/composable vs child); what are the integration points (API, timers, subscriptions, device access, parent callbacks); how is behavior verified after the change.
   - Growth signals: line count and growth since the last review (for example a file that multiplied in size) are signals only, never a limit; plus a second state owner, async coordination across several triggers, several side effects in one unit, a flag that is constant or permanently off.
   - Review criterion: one sentence-level test usable on a plan ("which unit will own X?") and on a diff ("did this change add a new owner or integration point to an existing unit?"). Code behind a permanently disabled flag MUST have a recorded reason or a decision to delete it.
   - Examples: Vue modal, React modal, simple field handler; each starts from the trigger action and the state owner, and none converts a watcher into `useEffect`.
   - Framework specifics: Vue (composable owning state plus effects, `computed` over watch, child components with props/emits); React (hook or child component owning state and effects, derive during render, Actions).
3. **Motive reconciliation.** `react-hooks` rule becomes "extract a hook to own stateful logic or side effects that belong together; do not extract merely to shorten a component or to hide a whole scenario in one large hook". Same note in `custom-hooks.md`. `vue-core` Split Trigger Rules gain a pointer line; the extraction rules stay.
4. **Thresholds.** In `vue-architecture/SKILL.md` the ~200 script lines, ~100 logic lines and "500+" god-component row are rephrased as signals referencing `vue-core` `component-responsibility.md` via relative link. The PR-size row in `team-standards.md` is unchanged (different concern: PR size); its review checklist gains a responsibility-growth check.
5. **No spec mechanism change.** Only an ADDED requirement in `skill-catalog` states the contract; existing requirements stay untouched.

## Impact

- Files: 2 new references, 6 edited markdown files under `skills/`. No README or test-count change (no new skill). Test (mandatory, task 3.1): assert both references exist, are linked, and share headings (add to `test/skills-structure.test.mjs`).
- Delivery: ships via `package.json` `files` (`skills`); no generated copies.
- Verification: `npm test`; review.md with Verdict APPROVE before apply since `skills/` changes.
