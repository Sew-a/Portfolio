import { screen, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { useAuthStore } from "@/src/store/useAuthStore";
import { TOKEN, user as account } from "@/src/test/fixtures";
import { renderWithRouter } from "@/src/test/render";
import { api, deferred, mockApi, server } from "@/src/test/server";
import AuthModal from "./AuthModal";

// Driven through AuthModal so the real useAuth, API layer and store are exercised.
const setup = () => {
  useAuthStore.getState().openAuthModal("signin");
  const view = renderWithRouter(<AuthModal />);
  const email = screen.getByLabelText("Email");
  const password = screen.getByLabelText("Password");
  const submit = () => screen.getByRole("button", { name: /sign(ing)? in/i });
  const fill = async (mail = account.email, pass = "password123") => {
    if (mail) await view.user.type(email, mail);
    if (pass) await view.user.type(password, pass);
  };
  return { ...view, password, submit, fill };
};

const ok = () => ({ json: { accessToken: TOKEN, user: account } });

describe("SignInForm", () => {
  it("posts the trimmed credentials and stores the session", async () => {
    const requests = mockApi("post", "/auth/signin", ok);
    const { user, fill, submit } = setup();

    await fill(`  ${account.email}  `);
    await user.click(submit());

    await waitFor(() => expect(useAuthStore.getState().isAuthModalOpen).toBe(false));
    expect(requests).toEqual([
      expect.objectContaining({
        method: "POST",
        path: "/auth/signin",
        authorization: null,
        contentType: "application/json",
        body: { email: account.email, password: "password123" },
      }),
    ]);
    expect(useAuthStore.getState()).toMatchObject({ token: TOKEN, user: account });
    expect(JSON.parse(localStorage.getItem("chat-auth")!).state).toEqual({ token: TOKEN, user: account });
  });

  it("submits with the Enter key", async () => {
    const requests = mockApi("post", "/auth/signin", ok);
    const { user, fill } = setup();

    await fill();
    await user.keyboard("{Enter}");

    await waitFor(() => expect(requests).toHaveLength(1));
  });

  it.each([
    ["an empty form", "", ""],
    ["a malformed email", "not-an-email", "password123"],
    ["a missing password", "ada@example.com", ""],
  ])("does not send %s", async (_name, mail, pass) => {
    const requests = mockApi("post", "/auth/signin", ok);
    const { user, fill, submit } = setup();

    await fill(mail, pass);
    await user.click(submit());

    expect(requests).toHaveLength(0);
  });

  // jsdom does not enforce minlength, so this checks the constraint the browser enforces.
  it("requires at least 8 password characters", () => {
    expect(setup().password).toHaveAttribute("minlength", "8");
  });

  it("disables submit while the request is in flight", async () => {
    const gate = deferred();
    const requests = mockApi("post", "/auth/signin", async () => {
      await gate.promise;
      return ok();
    });
    const { user, fill, submit } = setup();

    await fill();
    await user.click(submit());

    expect(submit()).toBeDisabled();
    await user.click(submit());
    gate.release();
    await waitFor(() => expect(useAuthStore.getState().token).toBe(TOKEN));
    expect(requests).toHaveLength(1);
  });

  it.each([
    ["an API message", { message: "Invalid credentials" }, 401, "Invalid credentials"],
    ["a list of validation errors", { message: ["email bad", "password short"] }, 400, "email bad, password short"],
    ["when to retry after the rate limit", { message: "ThrottlerException: Too Many Requests" }, 429, "Wait a minute"],
    ["a body without a message", {}, 500, "Request failed with status 500"],
    ["a response that does not match the schema", { accessToken: 1 }, 200, "Response failed schema validation"],
  ])("shows %s and stays signed out", async (_name, json, status, message) => {
    mockApi("post", "/auth/signin", () => ({ status, json }));
    const { user, fill, submit } = setup();

    await fill();
    await user.click(submit());

    expect(await screen.findByRole("alert")).toHaveTextContent(message);
    expect(useAuthStore.getState()).toMatchObject({ token: null, user: null, isAuthModalOpen: true });
    expect(submit()).toBeEnabled();
  });

  it.each([
    ["a network failure", () => HttpResponse.error()],
    ["a non-JSON response", () => new HttpResponse("<html>", { status: 200 })],
  ])("reports %s", async (_name, respond) => {
    server.use(http.post(api("/auth/signin"), respond));
    const { user, fill, submit } = setup();

    await fill();
    await user.click(submit());

    expect((await screen.findByRole("alert")).textContent).not.toBe("");
    expect(useAuthStore.getState().token).toBeNull();
  });
});
