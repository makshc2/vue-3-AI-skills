## Why

In a real project a modal component grew from 699 to 4641 lines, and a constant-false flag kept a dead camera branch alive. Current skills do not help an agent notice this during planning or review: Vue has three conflicting size thresholds (100/200/500 lines, `vue-architecture` is manual-only), React only says "extract a hook to share, not to shorten", and nothing mentions state ownership, async coordination, side effects or code behind a permanently disabled flag.

## What Changes

- Category `vue`, skill `skills/vue/vue-core/`: new `references/component-responsibility.md`, linked from `SKILL.md`; pointer from `references/composables.md` "Split Trigger Rules".
- Category `react`, skill `skills/react/react-core/`: new `references/component-responsibility.md` with the same H2 headings, linked from `SKILL.md`.
- `skills/react/react-hooks/SKILL.md` and `references/custom-hooks.md`: complement the "share, not shorten" rule - extraction is also justified by ownership of state or side effects.
- `skills/vue/vue-architecture/SKILL.md` and `references/team-standards.md`: replace the 100/200/500 thresholds with a pointer to the new signals; add a review check.
- Each reference holds a stack-neutral core (state owner, boundary, integration points, behavior check; line count and growth only as a signal) plus a framework-specific section.
- Scope decision: the package's own pipeline rules (`.agents/`, `openspec/config.yaml`) are out of scope; only `skills/` content, which ships via `package.json` `files`, changes.

## Non-goals

- No new skill, category, or preset; no change to `bin/presets.json`, `bin/`, or README tables.
- No hard line limit; size is only a signal.
- No extension of the `skill-catalog` mechanism for a shared cross-framework location; React stays self-contained (links only to react/html/css).
- No edits to `.agents/`, `openspec/config.yaml`, or main specs by hand.
- No watcher-to-`useEffect` translation in any example.

## Acceptance criteria

- Both `component-responsibility.md` files exist, are linked from their `SKILL.md`, and share identical H2 headings.
- The review criterion works for a plan and for code, and requires a recorded reason or a removal decision for code behind a permanently disabled flag.
- `react-hooks` guidance says extraction is justified by state/side-effect ownership, not size alone; `vue-architecture` no longer states three different thresholds.
- Examples (Vue modal, React modal, simple field handler) start from the trigger action and state owner.
- `npm test` passes; React skills keep their self-containment and description rules.
