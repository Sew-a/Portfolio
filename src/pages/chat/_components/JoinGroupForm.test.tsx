import { screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ChatPage from "@/src/pages/chat/page";
import { useChatStore } from "@/src/store/useChatStore";
import { makeGroup, signInAs, TOKEN } from "@/src/test/fixtures";
import { renderWithRouter } from "@/src/test/render";
import { deferred, mockApi } from "@/src/test/server";

const setup = async () => {
  signInAs();
  mockApi("get", "/groups", () => ({ json: [] }));
  const view = renderWithRouter(<ChatPage />, { route: "/chat" });
  const input = await screen.findByPlaceholderText(/K7M2P9QX/);
  const submit = () => screen.getByRole("button", { name: "Join" });
  return { ...view, input, submit };
};

const location = () => screen.getByTestId("location").textContent;

describe("JoinGroupForm", () => {
  it("sends the trimmed, upper-cased code and opens the group", async () => {
    const requests = mockApi("post", "/groups/join", () => ({ json: makeGroup("joined") }));
    const { user, input, submit } = await setup();

    await user.type(input, "  k7m2p9qx ");
    await user.click(submit());

    await waitFor(() => expect(location()).toBe("/chat/joined"));
    expect(requests[0]).toMatchObject({
      method: "POST",
      path: "/groups/join",
      authorization: `Bearer ${TOKEN}`,
      body: { inviteCode: "K7M2P9QX" },
    });
    expect(useChatStore.getState().groups[0].id).toBe("joined");
  });

  it("requires a code", async () => {
    const requests = mockApi("post", "/groups/join", () => ({ json: makeGroup("joined") }));
    const { user, submit } = await setup();

    await user.click(submit());

    expect(requests).toHaveLength(0);
  });

  // BUG: `required` accepts spaces and the value is trimmed afterwards, so an empty
  // invite code is posted to the API.
  it.fails("does not send a whitespace-only code", async () => {
    const requests = mockApi("post", "/groups/join", () => ({ status: 400, json: {} }));
    const { user, input, submit } = await setup();

    await user.type(input, "   ");
    await user.click(submit());
    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(requests).toHaveLength(0);
  });

  it("disables submit while pending", async () => {
    const gate = deferred();
    mockApi("post", "/groups/join", async () => {
      await gate.promise;
      return { json: makeGroup("joined") };
    });
    const { user, input, submit } = await setup();

    await user.type(input, "abc");
    await user.click(submit());

    expect(submit()).toBeDisabled();
    gate.release();
    await waitFor(() => expect(location()).toBe("/chat/joined"));
  });

  it("shows an unknown code error and keeps what was typed", async () => {
    mockApi("post", "/groups/join", () => ({ status: 404, json: { message: "No such group" } }));
    const { user, input, submit } = await setup();

    await user.type(input, "nope");
    await user.click(submit());

    expect(await screen.findByRole("alert")).toHaveTextContent("No such group");
    expect(input).toHaveValue("nope");
    expect(location()).toBe("/chat");
  });
});
