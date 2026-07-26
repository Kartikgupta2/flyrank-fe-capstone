# Project rules (learned from FE-04 drill)

- Forms use `react-hook-form` + `zod` for validation. Never manage form
  fields with raw `useState` + manual `onChange` handlers — validation
  timing and error state get inconsistent across the app otherwise.
- Every form input must have a `<label htmlFor="id">` linked to a matching
  `id`, plus `aria-invalid` and `aria-describedby` wired to its error
  message `<p id="...-error">` when invalid. A PR that adds an unlabeled
  input or a floating error message with no `aria-describedby` fails
  review.
- Never use `alert()`/`window.confirm()` for user feedback. Success and
  error states must render inline in the DOM (e.g. `role="status"` /
  `role="alert"` regions) so they're testable and accessible.
- Validation `mode` for forms defaults to `"onBlur"`, not `"onChange"`,
  unless a field specifically needs live feedback (e.g. a password
  strength meter). Re-validating on every keystroke produces error flicker
  while the user is still typing.
- Submit buttons must expose a disabled/loading state during async submit
  handlers to prevent double-submission.
- Any AI-generated component ships with tests covering: the happy path, at
  least one validation-rejection path per field, and the
  aria-describedby/aria-invalid wiring. "Write it, then write tests and run
  them" is the default verification loop, not optional.
