import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import SettingsForm from "./SettingsForm";

describe("SettingsForm", () => {
  it("blocks submit and shows error when name is empty", async () => {
    const onSave = vi.fn();
    render(<SettingsForm onSave={onSave} />);
    await userEvent.type(screen.getByLabelText("Email"), "a@b.com");
    await userEvent.click(screen.getByRole("button", { name: /save/i }));

    expect(await screen.findByText(/name must be at least/i)).toBeInTheDocument();
    expect(onSave).not.toHaveBeenCalled();
  });

  it("blocks submit and shows error when email is invalid", async () => {
    const onSave = vi.fn();
    render(<SettingsForm onSave={onSave} />);
    await userEvent.type(screen.getByLabelText("Name"), "Kartik");
    await userEvent.type(screen.getByLabelText("Email"), "not-an-email");
    await userEvent.click(screen.getByRole("button", { name: /save/i }));

    expect(await screen.findByText(/enter a valid email/i)).toBeInTheDocument();
    expect(onSave).not.toHaveBeenCalled();
  });

  it("calls onSave exactly once with valid data", async () => {
    const onSave = vi.fn().mockResolvedValue(undefined);
    render(<SettingsForm onSave={onSave} />);
    await userEvent.type(screen.getByLabelText("Name"), "Kartik Gupta");
    await userEvent.type(screen.getByLabelText("Email"), "kartik@example.com");
    await userEvent.click(screen.getByRole("button", { name: /save/i }));

    await waitFor(() => expect(onSave).toHaveBeenCalledTimes(1));
    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Kartik Gupta", email: "kartik@example.com" })
    );
  });

  it("associates the error message with the input via aria-describedby", async () => {
    render(<SettingsForm />);
    await userEvent.click(screen.getByRole("button", { name: /save/i }));
    const nameInput = await screen.findByLabelText("Name");
    expect(nameInput).toHaveAttribute("aria-describedby", "name-error");
    expect(nameInput).toHaveAttribute("aria-invalid", "true");
  });
});
