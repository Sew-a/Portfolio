import { act, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useChatStore } from "@/src/store/useChatStore";
import { makeGroup, makeMessage, signInAs, TOKEN, user as account } from "@/src/test/fixtures";
import { renderWithRouter } from "@/src/test/render";
import { deferred, mockApi } from "@/src/test/server";
import { sockets } from "@/src/test/socket";
import ChatRoom from "./ChatRoom";

const PATH = "/groups/g1/messages";
const items = () => screen.queryAllByRole("listitem");
const texts = () => items().map((li) => li.querySelector("p")?.textContent);
const socket = () => sockets[0];
const receive = (event: string, payload?: unknown) => act(() => socket().receive(event, payload));
const page = (from: number, size = 30) => Array.from({ length: size }, (_, i) => makeMessage(from + i));
const olderButton = () => screen.queryByRole("button", { name: /older|loading/i });
const composer = () => screen.getByRole("textbox", { name: "Message" });

const renderRoom = () => {
  signInAs();
  return renderWithRouter(<ChatRoom groupId="g1" group={makeGroup("g1")} />);
};

/** Renders the room and waits for the history to arrive. */
const open = async (history = [makeMessage(1)]) => {
  const requests = mockApi("get", PATH, () => ({ json: history }));
  const view = renderRoom();
  await waitFor(() => expect(screen.queryByText(/loading messages/i)).not.toBeInTheDocument());
  return { ...view, requests };
};

describe("ChatRoom history", () => {
  it("loads with the bearer token behind a loading state", async () => {
    const requests = mockApi("get", PATH, () => ({ json: [makeMessage(1), makeMessage(2)] }));
    renderRoom();

    expect(screen.getByText(/loading messages/i)).toBeInTheDocument();
    await waitFor(() => expect(texts()).toEqual(["message 1", "message 2"]));
    expect(requests[0]).toMatchObject({
      method: "GET",
      path: PATH,
      search: "",
      authorization: `Bearer ${TOKEN}`,
    });
  });

  it("names other authors, not the current user, and shows time and image", async () => {
    await open([
      makeMessage(1),
      makeMessage(2, { userId: account.id, user: { id: account.id, username: "ada" } }),
      makeMessage(3, { content: null, imageUrl: "https://example.com/cat.png" }),
    ]);
    const [other, own, image] = items();

    expect(within(other).getByText("grace")).toBeInTheDocument();
    expect(within(own).queryByText("ada")).not.toBeInTheDocument();
    expect(other.querySelector("time")).toHaveAttribute("datetime", makeMessage(1).createdAt);
    expect(image.querySelector("img[src='https://example.com/cat.png']")).toBeInTheDocument();
    expect(image.querySelector("p")).not.toBeInTheDocument();
  });

  it("has an empty state", async () => {
    await open([]);
    expect(items()).toHaveLength(0);
    expect(screen.getByText(/no messages yet/i)).toBeInTheDocument();
  });

  it.each([
    ["a server error", { status: 404, json: { message: "Not a member" } }, "Not a member"],
    ["a malformed history", { json: [{ id: 1 }] }, "Response failed schema validation"],
  ])("reports %s", async (_name, response, message) => {
    mockApi("get", PATH, () => response);
    renderRoom();
    expect(await screen.findByRole("alert")).toHaveTextContent(message);
    expect(items()).toHaveLength(0);
  });

  it("signs out on an expired token", async () => {
    mockApi("get", PATH, () => ({ status: 401, json: {} }));
    renderRoom();
    await waitFor(() => expect(useAuthStore.getState().token).toBeNull());
  });

  it("offers no older page when the first one is short", async () => {
    await open(page(1, 29));
    expect(olderButton()).not.toBeInTheDocument();
  });

  it("pages back from the oldest message and prepends the result", async () => {
    const gate = deferred();
    const requests = mockApi("get", PATH, async ({ search }) => {
      if (!search) return { json: page(100) };
      await gate.promise;
      return { json: page(1, 2) };
    });
    const { user } = renderRoom();

    await user.click(await screen.findByRole("button", { name: /older/i }));
    expect(olderButton()).toBeDisabled();
    gate.release();

    await waitFor(() => expect(items()).toHaveLength(32));
    expect(requests[1].search).toBe("?cursor=m100");
    expect(texts().slice(0, 3)).toEqual(["message 1", "message 2", "message 100"]);
    expect(olderButton()).not.toBeInTheDocument();
  });

  /** A full first page, then one failed attempt at the older page before it succeeds. */
  const failOlderOnce = () => {
    let failed = false;
    mockApi("get", PATH, ({ search }) => {
      if (!search) return { json: page(100) };
      if (failed) return { json: page(1, 2) };
      failed = true;
      return { status: 500, json: { message: "Try later" } };
    });
    return renderRoom();
  };

  it("reports a failed older page and allows a retry", async () => {
    const { user } = failOlderOnce();

    await user.click(await screen.findByRole("button", { name: /older/i }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Try later");
    expect(olderButton()).toBeEnabled();
    await user.click(olderButton()!);
    await waitFor(() => expect(items()).toHaveLength(32));
  });

  // BUG: useChatRoom.loadOlder never clears `error`, so the alert from a failed attempt
  // stays on screen after the retry succeeds.
  it.fails("clears the error once a retry succeeds", async () => {
    const { user } = failOlderOnce();
    await user.click(await screen.findByRole("button", { name: /older/i }));
    await screen.findByRole("alert");

    await user.click(olderButton()!);
    await waitFor(() => expect(items()).toHaveLength(32));

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});

describe("ChatRoom live socket", () => {
  it("connects to the chat namespace with the token and joins on every connect", async () => {
    await open();
    expect(sockets).toHaveLength(1);
    expect(socket().url).toMatch(/\/chat$/);
    expect(socket().options.auth).toEqual({ token: TOKEN });
    expect(socket().emitted).toEqual([]);

    receive("connect");
    receive("connect");

    expect(socket().emitted).toEqual([
      { event: "join_group", payload: { groupId: "g1" } },
      { event: "join_group", payload: { groupId: "g1" } },
    ]);
  });

  it("appends new messages once, ignoring other groups and malformed ones", async () => {
    await open();

    receive("new_message", makeMessage(2));
    receive("new_message", makeMessage(2));
    receive("new_message", makeMessage(3, { groupId: "other" }));
    receive("new_message", { id: "broken" });

    expect(texts()).toEqual(["message 1", "message 2"]);
  });

  it("keeps a message that arrives while history is still loading", async () => {
    const gate = deferred();
    mockApi("get", PATH, async () => {
      await gate.promise;
      return { json: [makeMessage(1)] };
    });
    renderRoom();

    receive("new_message", makeMessage(2));
    gate.release();

    await waitFor(() => expect(texts()).toEqual(["message 1", "message 2"]));
  });

  it("scrolls to the newest message", async () => {
    vi.spyOn(HTMLElement.prototype, "scrollHeight", "get").mockReturnValue(500);
    await open();
    const list = screen.getByRole("list").parentElement!;
    list.scrollTop = 0;

    receive("new_message", makeMessage(2));

    expect(list.scrollTop).toBe(500);
  });

  it("emits trimmed text from the composer", async () => {
    const { user } = await open();

    await user.type(composer(), "  hi there  {Enter}");

    expect(socket().emitted).toEqual([
      { event: "send_message", payload: { groupId: "g1", content: "hi there" } },
    ]);
  });

  it.each([
    ["a message", { statusCode: 400, message: "Too long" }, "Too long"],
    ["validation errors", { statusCode: 400, message: ["a", "b"] }, "a, b"],
    ["an unreadable payload", "boom", "Something went wrong"],
  ])("shows a socket exception with %s, until the next send", async (_name, payload, shown) => {
    const { user } = await open();

    receive("exception", payload);
    expect(screen.getByRole("alert")).toHaveTextContent(shown);

    await user.type(composer(), "again{Enter}");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("signs out on a 401 socket exception", async () => {
    await open();
    receive("exception", { statusCode: 401, message: "expired" });
    expect(useAuthStore.getState().token).toBeNull();
  });

  it("stops listening when the room is left", async () => {
    const { unmount } = await open();

    unmount();

    for (const event of ["connect", "new_message", "exception"]) {
      expect(socket().listenerCount(event)).toBe(0);
    }
  });

  it("joins right away on an already connected socket", async () => {
    const first = await open();
    receive("connect");
    first.unmount();
    socket().emitted.length = 0;

    renderWithRouter(<ChatRoom groupId="g1" />);

    expect(sockets).toHaveLength(1);
    expect(socket().emitted).toEqual([{ event: "join_group", payload: { groupId: "g1" } }]);
    await waitFor(() => expect(useChatStore.getState().messagesByGroup.g1).toHaveLength(1));
  });
});

describe("ChatRoom invite code", () => {
  const invite = () => screen.getByRole("button", { name: /invite code/i });

  it("copies the code to the clipboard and confirms", async () => {
    const { user } = await open();
    const before = invite().innerHTML;

    await user.click(invite());

    expect(await navigator.clipboard.readText()).toBe("CODEg1");
    expect(invite().innerHTML).not.toBe(before);
  });

  it("survives a blocked clipboard", async () => {
    const { user } = await open();
    const write = vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("denied"));
    const before = invite().innerHTML;

    await user.click(invite());

    expect(write).toHaveBeenCalled();
    expect(invite().innerHTML).toBe(before);
  });
});
