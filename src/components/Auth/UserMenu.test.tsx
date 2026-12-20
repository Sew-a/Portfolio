import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useAuthStore } from "@/src/store/useAuthStore";
import { signInAs } from "@/src/test/fixtures";
import { renderWithRouter } from "@/src/test/render";
import UserMenu from "./UserMenu";

const trigger = () => screen.getByRole("button", { name: "Account menu for ada" });
const menu = () => screen.queryByRole("menu");

const openMenu = async () => {
  signInAs();
  const view = renderWithRouter(<UserMenu />);
  await view.user.click(trigger());
  return view;
};

describe("UserMenu", () => {
  it("opens the sign-in popup when signed out", async () => {
    const { user } = renderWithRouter(<UserMenu />);
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(useAuthStore.getState()).toMatchObject({ isAuthModalOpen: true, authMode: "signin" });
  });

  it("opens and closes from the avatar button", async () => {
    signInAs();
    const { user } = renderWithRouter(<UserMenu />);
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
    expect(menu()).not.toBeInTheDocument();

    await user.click(trigger());
    expect(trigger()).toHaveAttribute("aria-expanded", "true");
    expect(menu()).toBeInTheDocument();

    await user.click(trigger());
    expect(menu()).not.toBeInTheDocument();
  });

  it("closes on an outside click but not on an inside one", async () => {
    const { user } = await openMenu();

    await user.click(menu()!);
    expect(menu()).toBeInTheDocument();

    await user.click(document.body);
    expect(menu()).not.toBeInTheDocument();
  });

  it("opens settings", async () => {
    const { user } = await openMenu();

    await user.click(screen.getByRole("menuitem", { name: "Settings" }));

    expect(useAuthStore.getState().isSettingsOpen).toBe(true);
    expect(menu()).not.toBeInTheDocument();
  });

  it("signs out and clears the stored session", async () => {
    const { user } = await openMenu();

    await user.click(screen.getByRole("menuitem", { name: "Sign out" }));

    expect(useAuthStore.getState()).toMatchObject({ token: null, user: null });
    expect(JSON.parse(localStorage.getItem("chat-auth")!).state).toEqual({ token: null, user: null });
    expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
  });

  it("shows the avatar image when the user has one", () => {
    signInAs({ avatarUrl: "https://example.com/a.png" });
    renderWithRouter(<UserMenu />);
    expect(trigger().querySelector("img")).toHaveAttribute("src", "https://example.com/a.png");
  });
});
