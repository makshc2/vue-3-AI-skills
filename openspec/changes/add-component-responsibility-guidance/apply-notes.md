# Apply notes — add-component-responsibility-guidance

- Execute tasks in order: 1.1 before 1.2 (1.2 copies Core questions, Growth signals and Review criterion word for word from 1.1), 3.1 after 2.4, 3.2 last.
- Both references need the same five H2 headings in the same order. The `sed`/`diff` check in 1.2 compares the text from "Core questions" up to and including "## Examples".
- Size is only a signal. Do not write "max N lines" or "N lines limit" anywhere in the new references.
- React files: link only into skills/react, skills/html, skills/css. Never backtick vue, typescript, javascript or design skill names. `react-hooks` -> `react-core` link only in custom-hooks.md, worded "if the react-core skill is installed, see ...".
- Do not change the react-core SKILL.md frontmatter description (it must start with "Use for" and be at most 350 characters).
- Do not translate any watcher into `useEffect` in the Examples.
- vue-architecture: rename the god-component row in both SKILL.md and component-patterns.md to "several owners, integration points, fast growth" with the same Problem and Solution cells. Reword the ~200, ~100 and ~150 line bullets as signals with a relative link to ../vue-core/references/component-responsibility.md.
- team-standards.md: add item 8 "Responsibility" to "What to Check". Leave the PR-size table and the sentence "PRs over 500 lines should be split" unchanged.
- In composables.md, mention the "state owner" in the new line under "Split Trigger Rules" (the spec requires it).
- Do NOT touch: bin/, README tables, .agents/, openspec/config.yaml, openspec/specs/ (main specs), tasks.md checkboxes outside apply rules, and other skills.
- The test goes in the new file test/component-responsibility.test.mjs (tasks.md wins over the wording in design.md); at least 6 assertions.
- Verification: `grep` checks from each task's Done-when; `npx vitest run test/component-responsibility.test.mjs`; `npm test -- react-skills`; `npm test`; `npx openspec validate add-component-responsibility-guidance --strict`.
