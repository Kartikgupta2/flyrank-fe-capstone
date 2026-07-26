// ROUND 2 — built from a precise prompt with file references, constraints,
// example behavior, and a verification step.
//
// Prompt used (paraphrased):
// "Build SettingsForm.jsx, a settings form with Name, Email, and an
//  Email-notifications toggle.
//  Constraints:
//   - Use react-hook-form + zod for validation, never uncontrolled raw state.
//   - Name: required, 2-50 chars. Email: required, valid email format.
//   - Every input must have a linked <label htmlFor>, aria-invalid, and
//     aria-describedby pointing at its error message when invalid.
//   - Submit button must show a disabled/loading state while submitting
//     and be disabled again if the form is invalid on blur.
//   - No alert() for feedback — show an inline success message region
//     with role="status".
//  Example behavior: submitting with an empty name shows 'Name is
//  required' under the Name field and does not call onSave.
//  After writing it, write tests (React Testing Library) that cover:
//  empty name blocked, invalid email blocked, valid submit calls onSave
//  once, and error text is associated via aria-describedby. Run the tests."

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const settingsSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be under 50 characters"),
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  notifications: z.boolean(),
});

export default function SettingsForm({ onSave = () => {} }) {
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(settingsSchema),
    defaultValues: { name: "", email: "", notifications: true },
    mode: "onBlur",
  });

  async function onSubmit(data) {
    setSaved(false);
    await onSave(data);
    setSaved(true);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          {...register("name")}
          aria-invalid={errors.name ? "true" : "false"}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && (
          <p id="name-error" role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          {...register("email")}
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <p id="email-error" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="notifications">
          <input id="notifications" type="checkbox" {...register("notifications")} />
          Email notifications
        </label>
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving…" : "Save"}
      </button>

      <p role="status">{saved && !isSubmitting ? "Settings saved." : ""}</p>
    </form>
  );
}
