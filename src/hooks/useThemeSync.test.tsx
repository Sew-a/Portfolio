import { act, render } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAppStore } from "@/src/store/useAppStore";
import { useThemeSync } from "./useThemeSync";

function Wrapper() {
  useThemeSync();
  return <div className="main-theme-wrapper" />;
}

const prefersLight = (matches: boolean) =>
  vi.stubGlobal("matchMedia", () => ({ matches }));

/** The store reads the saved theme when the module loads, so load it again. */
const initialTheme = async () => {
  vi.resetModules();
  return (await import("@/src/store/useAppStore")).useAppStore.getState().theme;
};

describe("theme", () => {
  beforeEach(() => {
    delete document.documentElement.dataset.theme;
  });

  it("applies a toggled theme to the page and remembers it", () => {
    useAppStore.setState({ theme: "dark" });
    const { container } = render(<Wrapper />);
    const wrapper = container.firstElementChild!;
    expect(wrapper.classList.contains("light-theme")).toBe(false);

    act(() => useAppStore.getState().toggleTheme());

    expect(wrapper.classList.contains("light-theme")).toBe(true);
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(localStorage.getItem("theme")).toBe("light");
  });

  it("prefers the saved theme over the system one", async () => {
    prefersLight(true);
    localStorage.setItem("theme", "dark");
    expect(await initialTheme()).toBe("dark");
  });

  it.each([
    [true, "light"],
    [false, "dark"],
  ])("follows the system when nothing is saved (light: %s)", async (matches, theme) => {
    prefersLight(matches);
    expect(await initialTheme()).toBe(theme);
  });
});
