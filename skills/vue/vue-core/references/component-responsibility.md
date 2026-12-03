# Component responsibility

## Core questions

- State owner — Which unit owns each piece of state and decides when it changes?
- Boundary — What crosses the boundary through props and events, and what belongs in a child component or a dedicated state owner?
- Integration points — Which unit calls the API, starts or stops timers, manages subscriptions, accesses devices, or calls parent callbacks?
- Behavior check — What action and observable result will verify the behavior after the change?

## Growth signals

Line count and growth since the last review are signals to revisit ownership and integration points, never a limit. Also look for:

- A second state owner inside the same unit.
- Async work coordinated across several triggers.
- Several side effects handled in one unit.
- A constant or permanently off flag guarding a branch.

## Review criterion

- Plan — Which unit will own each piece of state and each side effect?
- Diff — Did this change add a state owner or integration point to an existing unit? Name the owner of each added piece of state and side effect.
- Code behind a permanently disabled flag requires a recorded reason for keeping it or a decision to delete it.

## Examples

- **Edit modal.** Clicking Edit opens the modal. The parent owns whether the modal is open, and the modal owns the draft. If saving involves a request, move the draft, pending state, and request into a focused composable. The modal emits `saved` on success or `cancel` on dismissal so the parent can close it. Verify that a failed save leaves the draft available for retry.
- **Search field.** Typing updates the query. The field's containing component owns the query and updates it with `v-model`. Derive the filtered results with `computed` and verify that they update when the query changes.

## Framework specifics

- Use a composable to own related reactive state and side effects, such as the draft, pending state, and save request.
- Prefer `computed` over `watch` for derived values. Use `watch` when a reactive change must trigger a side effect.
- Give child components focused responsibilities. Pass data through props and report actions through emits.
