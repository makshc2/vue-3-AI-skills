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

- **Edit modal.** Clicking Edit opens the modal. The parent owns whether the modal is open, and the modal owns the draft. Keep the draft and submit request together in the modal or a focused hook. The modal calls `onSaved` on success or `onCancel` on dismissal so the parent can close it. Verify that a failed save leaves the draft available for retry.
- **Search field.** Typing updates the query. The containing component owns the query, sets it in the input's `onChange` handler, and derives the filtered results during render. Verify that the results update when the query changes.

## Framework specifics

- Give a focused hook or child component ownership of state and effects that belong together.
- Derive values from props and state during render.
- Use form Actions for submits. Keep the submit request and its pending or error state with the unit responsible for submission.
