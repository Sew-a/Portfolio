import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { useAuthStore } from "@/src/store/useAuthStore";
import { imageFile, TOKEN, user as account } from "@/src/test/fixtures";
import { renderWithRouter } from "@/src/test/render";
import { mockApi } from "@/src/test/server";
import AuthModal from "./AuthModal";

const setup = () => {
  useAuthStore.getState().openAuthModal("signup");
  const view = renderWithRouter(<AuthModal />);
  const submit = () => screen.getByRole("button", { name: /creat/i });
  const fill = async ({ username = "ada", email = account.email, password = "password123" } = {}) => {
    if (username) await view.user.type(screen.getByLabelText("Username"), username);
    if (email) await view.user.type(screen.getByLabelText("Email"), email);
    if (password) await view.user.type(screen.getByLabelText("Password"), password);
  };
  const filePicker = () => document.querySelector<HTMLInputElement>('input[type="file"]')!;
  return { ...view, submit, fill, filePicker };
};

const created = () => ({ status: 201, json: { accessToken: TOKEN, user: account } });

describe("SignUpForm", () => {
  it("posts the trimmed account details and signs in", async () => {
    const requests = mockApi("post", "/auth/signup", created);
    const { user, fill, submit } = setup();

    await fill({ username: "  ada  ", email: ` ${account.email} ` });
    await user.click(submit());

    await waitFor(() => expect(useAuthStore.getState().isAuthModalOpen).toBe(false));
    expect(requests[0]).toMatchObject({
      method: "POST",
      path: "/auth/signup",
      authorization: null,
      body: { username: "ada", email: account.email, password: "password123" },
    });
    expect(useAuthStore.getState().token).toBe(TOKEN);
  });

  it.each([
    ["without a username", { username: "" }],
    ["with a malformed email", { email: "nope" }],
    ["without a password", { password: "" }],
  ])("does not send the form %s", async (_name, values) => {
    const requests = mockApi("post", "/auth/signup", created);
    const { user, fill, submit } = setup();

    await fill(values);
    await user.click(submit());

    expect(requests).toHaveLength(0);
  });

  it.each([
    ["a whitespace-only username", "   "],
    ["a username that is too short once trimmed", " a "],
  ])("explains and does not send %s", async (_name, username) => {
    const requests = mockApi("post", "/auth/signup", created);
    const { user, fill, submit } = setup();

    await fill({ username });
    await user.click(submit());
    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(requests).toHaveLength(0);
    expect(screen.getByRole("alert")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Username"), "da");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("caps the username and password at the backend's limits", async () => {
    const requests = mockApi("post", "/auth/signup", created);
    const { user, fill, submit } = setup();

    await fill({ username: "u".repeat(35), password: "" });
    await user.click(screen.getByLabelText("Password"));
    await user.paste("p".repeat(200));
    await user.click(submit());

    await waitFor(() => expect(requests).toHaveLength(1));
    const { username, password } = requests[0].body as { username: string; password: string };
    expect(username).toHaveLength(32);
    expect(password).toHaveLength(128);
  });

  it("asks to wait when the rate limit is hit", async () => {
    mockApi("post", "/auth/signup", () => ({
      status: 429,
      json: { message: "ThrottlerException: Too Many Requests" },
    }));
    const { user, fill, submit } = setup();

    await fill();
    await user.click(submit());

    expect(await screen.findByRole("alert")).toHaveTextContent(/wait a minute/i);
    expect(submit()).toBeEnabled();
  });

  it("shows the server error when the email is taken", async () => {
    mockApi("post", "/auth/signup", () => ({ status: 409, json: { message: "Email already in use" } }));
    const { user, fill, submit } = setup();

    await fill();
    await user.click(submit());

    expect(await screen.findByRole("alert")).toHaveTextContent("Email already in use");
    expect(useAuthStore.getState().token).toBeNull();
    expect(submit()).toBeEnabled();
  });

  it("uploads the picked avatar with the new token after sign-up", async () => {
    const signUps = mockApi("post", "/auth/signup", created);
    const uploads = mockApi("post", "/users/me/avatar", () => ({
      json: { ...account, avatarUrl: "https://example.com/a.png" },
    }));
    const { user, fill, submit, filePicker } = setup();

    await user.upload(filePicker(), imageFile());
    await fill();
    await user.click(submit());

    await waitFor(() => expect(useAuthStore.getState().isAuthModalOpen).toBe(false));
    expect(signUps).toHaveLength(1);
    expect(uploads[0]).toMatchObject({ method: "POST", authorization: `Bearer ${TOKEN}` });
    expect(uploads[0].contentType).toContain("multipart/form-data");
    expect((uploads[0].body as FormData).has("file")).toBe(true);
    expect(useAuthStore.getState().user?.avatarUrl).toBe("https://example.com/a.png");
  });

  it("keeps the account and explains when only the avatar upload fails", async () => {
    mockApi("post", "/auth/signup", created);
    mockApi("post", "/users/me/avatar", () => ({ status: 413, json: { message: "File too large" } }));
    const { user, fill, submit, filePicker } = setup();

    await user.upload(filePicker(), imageFile());
    await fill();
    await user.click(submit());

    expect(await screen.findByRole("alert")).toHaveTextContent("File too large");
    expect(useAuthStore.getState()).toMatchObject({ token: TOKEN, isAuthModalOpen: true });
  });

  it("skips the upload when the picked avatar is removed", async () => {
    mockApi("post", "/auth/signup", created);
    const { user, fill, submit, filePicker } = setup();

    await user.upload(filePicker(), imageFile());
    await user.click(screen.getByRole("button", { name: "Remove" }));
    expect(screen.queryByRole("button", { name: "Remove" })).not.toBeInTheDocument();
    await fill();
    await user.click(submit());

    // An upload here would hit no handler and fail the test.
    await waitFor(() => expect(useAuthStore.getState().isAuthModalOpen).toBe(false));
  });

  it("opens the file chooser from the upload button", async () => {
    const { user, filePicker } = setup();
    let opened = 0;
    filePicker().addEventListener("click", () => opened++);

    await user.click(screen.getByRole("button", { name: "Upload picture" }));

    expect(opened).toBe(1);
  });

  it.each([
    ["an unsupported type", imageFile("a.pdf", "application/pdf")],
    ["a file over 10 MB", imageFile("a.png", "image/png", 10 * 1024 * 1024 + 1)],
  ])("rejects %s", async (_name, file) => {
    const { filePicker } = setup();

    await userEvent.setup({ applyAccept: false }).upload(filePicker(), file);

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Remove" })).not.toBeInTheDocument();
  });
});
