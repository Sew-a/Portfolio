import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import RotatingTitle from "./RotatingTitle";

const titles = [["alpha one"], ["beta", "two"], ["gamma"]];

const advance = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));
const heading = () => screen.getByRole("heading", { level: 1 });
const label = () => heading().getAttribute("aria-label");
const visibleText = () => heading().textContent;

describe("RotatingTitle", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("cycles through the titles and wraps around", async () => {
    render(<RotatingTitle titles={titles} holdMs={1000} />);
    expect(label()).toBe("alpha one");

    await advance(1000);
    expect(label()).toBe("beta two");
    await advance(1000);
    expect(label()).toBe("gamma");
    await advance(1000);
    expect(label()).toBe("alpha one");
  });

  it("swaps the visible words along with the accessible name", async () => {
    render(<RotatingTitle titles={titles} holdMs={1000} />);
    await advance(1000);
    await advance(500);
    expect(visibleText()).toBe("betatwo");
  });

  it("holds each title for the full duration", async () => {
    render(<RotatingTitle titles={titles} />);
    await advance(3199);
    expect(label()).toBe("alpha one");
    await advance(1);
    expect(label()).toBe("beta two");
  });

  it("never rotates a single title", async () => {
    render(<RotatingTitle titles={[["only"]]} holdMs={10} />);
    await advance(100);
    expect(label()).toBe("only");
    expect(vi.getTimerCount()).toBe(0);
  });

  it("stops its timer on unmount", () => {
    const clear = vi.spyOn(window, "clearTimeout");
    const set = vi.spyOn(window, "setTimeout");
    const { unmount } = render(<RotatingTitle titles={titles} holdMs={1000} />);
    const timer = set.mock.results[set.mock.calls.findIndex(([, ms]) => ms === 1000)].value;

    unmount();

    expect(clear).toHaveBeenCalledWith(timer);
  });
});
