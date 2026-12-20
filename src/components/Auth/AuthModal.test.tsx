import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useAuthStore } from "@/src/store/useAuthStore";
import { user as account } from "@/src/test/fixtures";
import { renderWithRouter } from "@/src/test/render";
import { mockApi } from "@/src/test/server";
import AuthModal from "./AuthModal";

/** Mirrors LayoutWrapper: the modal exists only while the store says it is open. */
function Host() {
  const isOpen = useAuthStore((s) => s.isAuthModalOpen);
  return isOpen ? <AuthModal /> : null;
}

const open = () => {
  useAuthStore.getState().openAuthModal("signin");
  return renderWithRouter(<Host />);
};

type User = ReturnType<typeof open>["user"];

const dialog = () => screen.queryByRole("dialog");
const tab = (name: string) => screen.getByRole("tab", { name });

describe("AuthModal", () => {
  it.each([
    ["the close button", (u: User) => u.click(screen.getByRole("button", { name: "Close" }))],
    ["Escape", (u: User) => u.keyboard("{Escape}")],
    ["a backdrop click", (u: User) => u.click(screen.getByRole("dialog").parentElement!)],
  ])("closes with %s", async (_name, close) => {
    const { user } = open();

    await close(user);

    expect(dialog()).not.toBeInTheDocument();
    expect(useAuthStore.getState().isAuthModalOpen).toBe(false);
  });

  it("stays open when the dialog itself is clicked", async () => {
    const { user } = open();
    await user.click(screen.getByRole("dialog"));
    expect(dialog()).toBeInTheDocument();
  });

  it("locks page scroll while open and restores it afterwards", async () => {
    document.body.style.overflow = "auto";
    const { user } = open();
    expect(document.body.style.overflow).toBe("hidden");
    expect(document.documentElement.style.overflow).toBe("hidden");

    await user.keyboard("{Escape}");

    expect(document.body.style.overflow).toBe("auto");
    expect(document.documentElement.style.overflow).toBe("");
    document.body.style.overflow = "";
  });

  it("switches between the sign-in and sign-up forms", async () => {
    const { user } = open();
    expect(tab("Sign in")).toHaveAttribute("aria-selected", "true");
    expect(screen.queryByLabelText("Username")).not.toBeInTheDocument();

    await user.click(tab("Sign up"));
    expect(tab("Sign up")).toHaveAttribute("aria-selected", "true");
    expect(screen.getByLabelText("Username")).toBeInTheDocument();
    expect(useAuthStore.getState().authMode).toBe("signup");

    await user.click(tab("Sign in"));
    expect(screen.queryByLabelText("Username")).not.toBeInTheDocument();
  });

  it("drops the error message when switching tabs", async () => {
    mockApi("post", "/auth/signin", () => ({ status: 401, json: { message: "Bad credentials" } }));
    const { user } = open();
    await user.type(screen.getByLabelText("Email"), account.email);
    await user.type(screen.getByLabelText("Password"), "password123");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByRole("alert")).toBeInTheDocument();

    await user.click(tab("Sign up"));

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
