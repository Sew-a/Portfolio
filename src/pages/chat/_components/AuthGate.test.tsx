import { act, screen } from "@testing-library/react";
import { StrictMode } from "react";
import { describe, expect, it } from "vitest";
import { useAuthStore } from "@/src/store/useAuthStore";
import { signInAs } from "@/src/test/fixtures";
import { renderWithRouter } from "@/src/test/render";
import AuthGate from "./AuthGate";

const gate = (
  <AuthGate>
    <button>secret action</button>
  </AuthGate>
);
const secret = () => screen.queryByRole("button", { name: "secret action" });
const isOpen = () => useAuthStore.getState().isAuthModalOpen;

describe("AuthGate", () => {
  it("renders the children for a signed-in user without prompting", () => {
    signInAs();
    renderWithRouter(gate);
    expect(secret()).toBeInTheDocument();
    expect(isOpen()).toBe(false);
  });

  it("hides the children and opens the sign-in popup when signed out", () => {
    renderWithRouter(<StrictMode>{gate}</StrictMode>);
    expect(secret()).not.toBeInTheDocument();
    expect(useAuthStore.getState()).toMatchObject({ isAuthModalOpen: true, authMode: "signin" });
  });

  it("does not reopen a dismissed popup, but the button does", async () => {
    const { user } = renderWithRouter(gate);
    act(() => useAuthStore.getState().closeAuthModal());
    expect(isOpen()).toBe(false);

    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(isOpen()).toBe(true);
  });

  it("follows the session as it starts and ends", () => {
    renderWithRouter(gate);

    act(() => signInAs());
    expect(secret()).toBeInTheDocument();

    act(() => useAuthStore.getState().clearSession());
    expect(secret()).not.toBeInTheDocument();
  });
});
