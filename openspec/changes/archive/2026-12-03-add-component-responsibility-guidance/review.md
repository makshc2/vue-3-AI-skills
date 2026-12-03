# Spec Review

**Change:** add-component-responsibility-guidance
**Date:** 2026-12-03
**Verdict:** APPROVE

## Checklist summary

- Proposal: ✓ Scope, Non-goals and acceptance criteria match design and tasks (two new references, six edited files plus the `component-patterns.md` row, one test). There is no scope creep: no new skill, category or preset; `bin/`, README, `.agents/` and `openspec/config.yaml` are untouched; there is no hard line limit.
- Design: ✓ Decisions 1-5 are consistent with the proposal and tasks. React self-containment and the manual-only status of `vue-architecture` are respected. The "mandatory test" wording now matches task 3.1.
- Tasks: ✓ All 8 tasks are executable from Files/Do/Done-when alone. Every referenced path and heading exists in the repository: `vue-core/SKILL.md` "1.1 References (on demand)" and "1.2 Plan component boundaries"; `composables.md` "## Split Trigger Rules"; `react-core/SKILL.md` "References (open on demand)" and "1) Components and props" (line 54 "One responsibility per component"); `react-hooks/SKILL.md` "9) Custom hooks" (line 134); `custom-hooks.md` "## Rules"; `vue-architecture/SKILL.md` "2.2 Splitting Rules", "3.1 When to Extract a Composable" and anti-pattern row 502; `component-patterns.md:343`; `team-standards.md` "What to Check" (items 1-7, so item 8 is new) and the PR-size rule at line 180. The thresholds that remain are covered by the greps (`~200`, `~100`, `500+` appear only in the targeted files; the `team-standards.md` PR table is deliberately kept).
- Delta specs: ✓ `specs/skill-catalog/spec.md` now covers every design behaviour: the reference files and headings, signals not limits, the plan/diff criterion with the constant-false flag, the extraction reconciliation (including the `component-patterns.md` scenario), the `team-standards.md` Responsibility check with the PR-size rule kept, and the wiring from entry points. Only ADDED requirements are used, so there is no conflict with main `openspec/specs/` (React description and self-containment contract, reachable references).
- Vue 3 checklist: N/A. `.agents/orchestrator.yaml` has `stack: node`, and the change only edits skills markdown and a vitest file; it adds no application code (`<script setup>`, Pinia and Axios rules do not apply).

## Notes

- Minor: design.md says the test is added "to `test/skills-structure.test.mjs`" while task 3.1 creates `test/component-responsibility.test.mjs`. Follow tasks.md (a new file); this does not block.
- Minor: the wiring requirement says `composables.md` should "name the state owner", while task 2.1 words the line as "a unit owns state plus side effects". The implementer should mention "state owner" in that line for strict alignment.
- Minor: task 2.3 uses conditional wording for the `react-hooks` to `react-core` link, so a `--skill react-hooks` install leaves no dangling reference. This resolves the earlier Major finding.
- Risk: the `~150 lines` `<template>` bullet in `vue-architecture/SKILL.md` is not covered by a grep. Task 2.4 says to reword it as a signal; check it manually.
- Risk: renaming the god-component row in `component-patterns.md` and `SKILL.md` must keep the Problem and Solution cells unchanged.

## Previous findings

1. Task 2.4 must also edit `skills/vue/vue-architecture/references/component-patterns.md` (line 343 "God component (500+ LOC)"): **resolved**. The task's Files, Do and Done-when now include that file, and the grep covers `500\+ ?(lines|LOC)`; the line exists at `component-patterns.md:343`.
2. The delta spec must cover review-checklist item 8 of `team-standards.md`, the wiring from entry points and the scenario "No conflicting threshold in references": **resolved**. `spec.md` contains the requirements "Responsibility review check" and "Responsibility guidance is wired from entry points", and the scenario "No conflicting threshold in references".
