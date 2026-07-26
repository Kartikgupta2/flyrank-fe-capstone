// ROUND 1 — built from a single vague prompt:
// Prompt used: "make me a settings form"
// No file references, no constraints, no verification step given.
// Output accepted as-is, no follow-up review.

import { useState } from "react";

export default function SettingsForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notifications, setNotifications] = useState(true);

  function handleSubmit(e) {
    e.preventDefault();
    console.log("saved", { name, email, notifications });
    alert("Settings saved!");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
          />
          Email notifications
        </label>
      </div>
      <button type="submit">Save</button>
    </form>
  );
}

// Issues this version has (found during review, see WORKFLOW.md):
// - No validation at all: empty name / malformed email are silently "saved"
// - No error messages, no aria-describedby, no aria-invalid
// - Labels aren't linked to inputs via htmlFor/id (bad for screen readers)
// - No loading/disabled state on submit, form can be double-submitted
// - alert() for success feedback is not accessible or testable
// - No tests
