import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import MessageComposer from "./MessageComposer";

const setup = () => {
  const onSend = vi.fn();
  const user = userEvent.setup();
  render(<MessageComposer onSend={onSend} />);
  return {
    onSend,
    user,
    input: screen.getByRole("textbox", { name: "Message" }),
    send: screen.getByRole("button", { name: "Send message" }),
  };
};

type View = ReturnType<typeof setup>;

describe("MessageComposer", () => {
  it("starts focused with sending disabled", () => {
    const { input, send } = setup();
    expect(input).toHaveFocus();
    expect(send).toBeDisabled();
  });

  it.each([
    ["the send button", (v: View) => v.user.click(v.send)],
    ["the Enter key", (v: View) => v.user.keyboard("{Enter}")],
  ])("sends with %s and clears the input", async (_name, submit) => {
    const view = setup();
    await view.user.type(view.input, "hello");

    await submit(view);

    expect(view.onSend).toHaveBeenCalledExactlyOnceWith("hello");
    expect(view.input).toHaveValue("");
    expect(view.send).toBeDisabled();
  });

  it("ignores a blank message", async () => {
    const { user, input, send, onSend } = setup();

    await user.type(input, "   {Enter}");

    expect(send).toBeDisabled();
    expect(onSend).not.toHaveBeenCalled();
    expect(input).toHaveValue("   ");
  });
});
