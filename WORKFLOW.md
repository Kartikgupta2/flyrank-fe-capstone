# WORKFLOW.md — AI-Assisted Workflow Drill

**Feature built:** Settings form (Name, Email, Email-notifications toggle) with validation.

## Round 1: vague prompt

Prompt: *"make me a settings form"* — no file references, no constraints, no
example behavior, no verification step. Output was accepted as-is and saved
straight to `round1-vague/SettingsForm.jsx`.

## Round 2: precise prompt

Prompt specified the exact file, named `react-hook-form` + `zod` as the
validation approach, gave concrete rules (label linkage, aria-invalid,
aria-describedby, disabled/loading submit state, no `alert()`), gave one
concrete example of expected behavior (empty name → inline error, no save),
and ended with an explicit verification step: "write tests, then run them."
I ran an explore→plan→code→verify loop rather than a single shot — the model
proposed the schema and component shape first, I approved it, then it wrote
the component and the test file, and I ran `vitest`. All 4 tests passed on
the first run.

## Diff summary (`diff round1-vague/... round2-careful/...`)

- **Correctness:** Round 1 has zero validation — an empty name or a string
  like `"not-an-email"` gets "saved" silently via `console.log` + `alert()`.
  Round 2 rejects both, using a zod schema, and blocks `onSave` from firing
  until the data is valid (verified by the "blocks submit" tests).
- **Accessibility:** Round 1's `<label>` tags aren't linked to their inputs
  (no `htmlFor`/`id` pair), so a screen reader won't associate them. There's
  no `aria-invalid` or `aria-describedby`, so error state is invisible to
  assistive tech (moot anyway, since Round 1 has no errors). Round 2 links
  every label, sets `aria-invalid` dynamically, and points
  `aria-describedby` at the specific error `<p id="...-error">`, confirmed
  by an explicit test asserting that attribute pairing.
- **Edge cases:** Round 1 doesn't handle double-submission (no
  disabled/loading state) and gives feedback via `alert()`, which blocks the
  JS thread and isn't screen-reader-friendly. Round 2 disables the submit
  button while `isSubmitting` is true and shows a `role="status"` region
  instead, which is both non-blocking and announced by assistive tech.
- **Review effort:** Round 1 took ~3 minutes to generate and looked
  "finished" at a glance, but reviewing it surfaced 5 real defects (see
  comments at the bottom of `round1-vague/SettingsForm.jsx`) that would have
  needed a second pass to fix — effectively redoing most of the work. Round
  2 took longer up front (~12 minutes including writing the prompt and
  reviewing the plan step), but needed zero fixes after the tests passed —
  the AI mistake was caught *before* code existed, not after.

## AI mistake I caught

In the first draft the model proposed for Round 2's plan, it initially set
`mode: "onChange"` for `react-hook-form`, which would have re-validated (and
error-flashed) on every keystroke, including while a user is still mid-way
through typing a valid email. I caught this during the plan-review step and
asked for `mode: "onBlur"` instead, so errors only appear after the user
leaves a field — a much better UX call that the vague Round 1 approach never
would have surfaced at all, since Round 1 has no validation timing to get
wrong in the first place.

## Net lesson

Round 2 *felt* slower while writing the prompt and reviewing the plan, but
end-to-end (generation + review + fixing) it was faster than Round 1,
because Round 1's "savings" were fake — all the missing validation,
accessibility, and edge-case handling still had to be added by hand, and
finding those gaps required a careful manual review anyway. Spending time on
the prompt up front (constraints + example behavior + a verification step)
moved that review cost from "manual code audit after the fact" to "cheap
automated test run," which is strictly cheaper.
