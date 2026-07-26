# FE-04: AI-Assisted Workflow Drill

- `round1-vague/` — settings form built from a single vague prompt (branch: `round1-vague`)
- `round2-careful/` — same feature built from a precise, verified prompt (branch: `round2-careful`)
- `WORKFLOW.md` — diff-based comparison of the two rounds
- `CLAUDE.md` — project rules learned from this drill

Run round 2's tests:
```
npm install
npx vitest run round2-careful/SettingsForm.test.jsx
```
