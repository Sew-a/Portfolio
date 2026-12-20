import { act, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { routeNames } from "@/src/routes/mainRoutes";
import { useAppStore } from "@/src/store/useAppStore";
import { useAuthStore } from "@/src/store/useAuthStore";
import { signInAs } from "@/src/test/fixtures";
import { renderWithRouter } from "@/src/test/render";
import Header from "./Header";

const location = () => screen.getByTestId("location").textContent;
const menuButton = () => screen.getByRole("button", { name: "Toggle menu" });
const navLinks = () => within(screen.getByRole("navigation")).getAllByRole("link");

describe("Header navigation", () => {
  it("has one link per route, each pointing at its path", () => {
    renderWithRouter(<Header />);
    expect(navLinks().map((a) => a.getAttribute("href"))).toEqual(routeNames.map((r) => r.path));
  });

  it("navigates when a link is clicked", async () => {
    const { user } = renderWithRouter(<Header />);
    for (const [index, route] of [...routeNames.entries()].reverse()) {
      await user.click(navLinks()[index]);
      expect(location()).toBe(route.path);
    }
  });
});

describe("Header mobile menu", () => {
  it("toggles open and closed from the menu button", async () => {
    const { user } = renderWithRouter(<Header />);
    const closedIcon = menuButton().innerHTML;

    await user.click(menuButton());
    expect(menuButton().innerHTML).not.toBe(closedIcon);

    await user.click(menuButton());
    expect(menuButton().innerHTML).toBe(closedIcon);
  });

  it("closes after navigating to another page", async () => {
    const { user } = renderWithRouter(<Header />);
    const closedIcon = menuButton().innerHTML;

    await user.click(menuButton());
    await user.click(navLinks()[1]);

    expect(menuButton().innerHTML).toBe(closedIcon);
  });

  // BUG: the menu only closes when the pathname changes, so tapping the link of the page
  // you are already on leaves the full-screen mobile menu open.
  it.fails("closes after tapping the link of the current page", async () => {
    const { user } = renderWithRouter(<Header />);
    const closedIcon = menuButton().innerHTML;

    await user.click(menuButton());
    await user.click(navLinks()[0]);

    expect(menuButton().innerHTML).toBe(closedIcon);
  });
});

describe("Header theme toggle", () => {
  it("flips the theme in the store and relabels itself", async () => {
    const { user } = renderWithRouter(<Header />);

    await user.click(screen.getByRole("button", { name: "Switch to light mode" }));
    expect(useAppStore.getState().theme).toBe("light");

    await user.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    expect(useAppStore.getState().theme).toBe("dark");
  });
});

describe("Header account control", () => {
  const signInButtons = () => screen.queryAllByRole("button", { name: "Sign in" });

  it("is hidden for signed-out visitors outside the chat", () => {
    renderWithRouter(<Header />, { route: "/work" });
    expect(signInButtons()).toHaveLength(0);
  });

  it.each(["/chat", "/chat/g1"])("offers sign-in on %s", async (route) => {
    const { user } = renderWithRouter(<Header />, { route });

    // Desktop and mobile slots; CSS shows one of them.
    expect(signInButtons()).toHaveLength(2);
    await user.click(signInButtons()[0]);

    expect(useAuthStore.getState()).toMatchObject({ isAuthModalOpen: true, authMode: "signin" });
  });

  it("shows the account menu everywhere once signed in, and drops it on sign-out", () => {
    renderWithRouter(<Header />, { route: "/work" });

    act(() => signInAs());
    expect(screen.getAllByRole("button", { name: "Account menu for ada" })).toHaveLength(2);

    act(() => useAuthStore.getState().clearSession());
    expect(screen.queryByRole("button", { name: /Account menu/ })).not.toBeInTheDocument();
  });
});
