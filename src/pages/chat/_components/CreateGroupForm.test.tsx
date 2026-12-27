import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ChatPage from "@/src/pages/chat/page";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useChatStore } from "@/src/store/useChatStore";
import { makeGroup, signInAs, TOKEN } from "@/src/test/fixtures";
import { renderWithRouter } from "@/src/test/render";
import { deferred, mockApi } from "@/src/test/server";

// Driven through the chat lobby so the real useGroups, API layer and store are exercised.
const setup = async () => {
  signInAs();
  mockApi("get", "/groups", () => ({ json: [] }));
  const view = renderWithRouter(<ChatPage />, { route: "/chat" });
  const input = await screen.findByPlaceholderText(/group name/i);
  const submit = () => screen.getByRole("button", { name: "Create" });
  return { ...view, input, submit };
};

const location = () => screen.getByTestId("location").textContent;
const created = () => ({ status: 201, json: makeGroup("new") });

describe("CreateGroupForm", () => {
  it.each([
    ["a trimmed name", "  Book club  ", { name: "Book club" }],
    ["no name", "", {}],
    ["a blank name", "   ", {}],
  ])("creates a group with %s and opens it", async (_name, typed, body) => {
    const requests = mockApi("post", "/groups", created);
    const { user, input, submit } = await setup();

    if (typed) await user.type(input, typed);
    await user.click(submit());

    await waitFor(() => expect(location()).toBe("/chat/new"));
    expect(requests).toEqual([
      expect.objectContaining({ method: "POST", path: "/groups", authorization: `Bearer ${TOKEN}`, body }),
    ]);
    expect(useChatStore.getState().groups.map((g) => g.id)).toEqual(["new"]);
  });

  it("caps the name at the backend's 64 characters", async () => {
    const requests = mockApi("post", "/groups", created);
    const { user, input, submit } = await setup();

    await user.type(input, "x".repeat(70));
    await user.click(submit());

    await waitFor(() => expect(requests).toHaveLength(1));
    expect(requests[0].body).toEqual({ name: "x".repeat(64) });
  });

  it("blocks a second submit while pending", async () => {
    const gate = deferred();
    mockApi("post", "/groups", async () => {
      await gate.promise;
      return created();
    });
    const { user, submit } = await setup();

    await user.click(submit());

    expect(submit()).toBeDisabled();
    gate.release();
    await waitFor(() => expect(location()).toBe("/chat/new"));
  });

  it.each([
    ["a server error", { status: 400, json: { message: ["name too long"] } }, "name too long"],
    ["an invalid group payload", { json: { id: 1 } }, "Response failed schema validation"],
  ])("shows %s and stays on the lobby", async (_name, response, message) => {
    mockApi("post", "/groups", () => response);
    const { user, submit } = await setup();

    await user.click(submit());

    expect(await screen.findByRole("alert")).toHaveTextContent(message);
    expect(location()).toBe("/chat");
    expect(useChatStore.getState().groups).toEqual([]);
    expect(submit()).toBeEnabled();
  });

  it("signs out on an expired token", async () => {
    mockApi("post", "/groups", () => ({ status: 401, json: { message: "Unauthorized" } }));
    const { user, submit } = await setup();

    await user.click(submit());

    await waitFor(() => expect(useAuthStore.getState().token).toBeNull());
    expect(screen.queryByRole("button", { name: "Create" })).not.toBeInTheDocument();
  });
});
