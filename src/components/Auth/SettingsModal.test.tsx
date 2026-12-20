import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useChatStore } from "@/src/store/useChatStore";
import { imageFile, makeMessage, signInAs, TOKEN, user as account } from "@/src/test/fixtures";
import { renderWithRouter } from "@/src/test/render";
import { deferred, mockApi } from "@/src/test/server";
import SettingsModal from "./SettingsModal";

const setup = (overrides: Parameters<typeof signInAs>[0] = {}) => {
  signInAs(overrides);
  useAuthStore.getState().openSettings();
  const view = renderWithRouter(<SettingsModal />);
  return {
    ...view,
    username: () => screen.getByRole("textbox", { name: "Username" }),
    save: () => screen.getByRole("button", { name: "Save" }),
    filePicker: () => document.querySelector<HTMLInputElement>('input[type="file"]')!,
  };
};

const rename = async (view: ReturnType<typeof setup>, value: string) => {
  await view.user.clear(view.username());
  if (value) await view.user.type(view.username(), value);
};

describe("SettingsModal username", () => {
  it.each([
    ["unchanged", "ada"],
    ["only padded", "  ada  "],
    ["too short", "a"],
    ["blank", "   "],
  ])("cannot save a name that is %s", async (_name, value) => {
    const view = setup();
    await rename(view, value);
    expect(view.save()).toBeDisabled();
    // A request here would hit no handler and fail the test.
    await view.user.type(view.username(), "{Enter}");
  });

  it("caps the input at 32 characters", async () => {
    const view = setup();
    await rename(view, "x".repeat(40));
    expect(view.username()).toHaveValue("x".repeat(32));
  });

  it("patches the trimmed name, updates the store and refreshes chat authors", async () => {
    const requests = mockApi("patch", "/users/me", () => ({ json: { ...account, username: "countess" } }));
    useChatStore.getState().setMessages("g1", [makeMessage(1, { userId: account.id })], false);
    const view = setup();

    await rename(view, "  countess ");
    await view.user.click(view.save());

    expect(await screen.findByRole("status")).toBeInTheDocument();
    expect(requests[0]).toMatchObject({
      method: "PATCH",
      path: "/users/me",
      authorization: `Bearer ${TOKEN}`,
      body: { username: "countess" },
    });
    expect(useAuthStore.getState().user?.username).toBe("countess");
    expect(useChatStore.getState().messagesByGroup.g1[0].user.username).toBe("countess");
    expect(view.save()).toBeDisabled();
  });

  it("disables the controls while saving", async () => {
    const gate = deferred();
    mockApi("patch", "/users/me", async () => {
      await gate.promise;
      return { json: { ...account, username: "countess" } };
    });
    const view = setup();

    await rename(view, "countess");
    await view.user.click(view.save());

    expect(view.save()).toBeDisabled();
    expect(screen.getByRole("button", { name: /picture/i })).toBeDisabled();
    gate.release();
    await waitFor(() => expect(screen.getByRole("button", { name: /picture/i })).toBeEnabled());
  });

  it("shows the server error and keeps the old name", async () => {
    mockApi("patch", "/users/me", () => ({ status: 409, json: { message: "Name taken" } }));
    const view = setup();

    await rename(view, "countess");
    await view.user.click(view.save());

    expect(await screen.findByRole("alert")).toHaveTextContent("Name taken");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(useAuthStore.getState().user?.username).toBe("ada");
  });

  it("signs out and disappears when the token has expired", async () => {
    mockApi("patch", "/users/me", () => ({ status: 401, json: { message: "Unauthorized" } }));
    const view = setup();

    await rename(view, "countess");
    await view.user.click(view.save());

    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(useAuthStore.getState()).toMatchObject({ token: null, user: null, isSettingsOpen: false });
  });
});

describe("SettingsModal avatar", () => {
  it("uploads a picked image as multipart", async () => {
    const requests = mockApi("post", "/users/me/avatar", () => ({
      json: { ...account, avatarUrl: "https://example.com/new.png" },
    }));
    const view = setup();

    await view.user.upload(view.filePicker(), imageFile());

    await waitFor(() =>
      expect(useAuthStore.getState().user?.avatarUrl).toBe("https://example.com/new.png"),
    );
    expect(requests[0].authorization).toBe(`Bearer ${TOKEN}`);
    expect(requests[0].contentType).toContain("multipart/form-data");
    expect((requests[0].body as FormData).has("file")).toBe(true);
    expect(await screen.findByRole("status")).toBeInTheDocument();
  });

  it("removes the avatar by patching null", async () => {
    const requests = mockApi("patch", "/users/me", () => ({ json: account }));
    const view = setup({ avatarUrl: "https://example.com/old.png" });

    await view.user.click(screen.getByRole("button", { name: "Remove" }));

    await waitFor(() => expect(useAuthStore.getState().user?.avatarUrl).toBeNull());
    expect(requests[0].body).toEqual({ avatarUrl: null });
    expect(screen.queryByRole("button", { name: "Remove" })).not.toBeInTheDocument();
  });

  it("offers no removal when there is no avatar", () => {
    setup();
    expect(screen.queryByRole("button", { name: "Remove" })).not.toBeInTheDocument();
  });

  it("rejects an unsupported file without calling the API", async () => {
    const view = setup();

    await userEvent.setup({ applyAccept: false }).upload(view.filePicker(), imageFile("a.txt", "text/plain"));

    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
});

describe("SettingsModal dismissal", () => {
  it.each([
    ["the close button", () => userEvent.click(screen.getByRole("button", { name: "Close" }))],
    ["Escape", () => userEvent.keyboard("{Escape}")],
    ["a backdrop click", () => userEvent.click(screen.getByRole("dialog").parentElement!)],
  ])("closes with %s", async (_name, close) => {
    setup();
    await close();
    expect(useAuthStore.getState().isSettingsOpen).toBe(false);
  });

  it("stays open on a click inside, with page scroll locked", async () => {
    const view = setup();
    await view.user.click(screen.getByRole("dialog"));
    expect(useAuthStore.getState().isSettingsOpen).toBe(true);
    expect(document.body.style.overflow).toBe("hidden");
  });
});
