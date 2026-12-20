import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithRouter } from "@/src/test/render";
import LiveLink from "./LiveLink";
import { liveLabel } from "./liveLabel";

describe("LiveLink", () => {
  it("routes internal paths inside the app", async () => {
    const { user } = renderWithRouter(<LiveLink href="/chat">open</LiveLink>);
    await user.click(screen.getByRole("link", { name: "open" }));
    expect(screen.getByTestId("location")).toHaveTextContent("/chat");
  });

  it("leaves external URLs to a new tab", () => {
    renderWithRouter(<LiveLink href="https://example.com">open</LiveLink>);
    expect(screen.getByRole("link", { name: "open" })).toHaveAttribute("target", "_blank");
  });
});

describe("liveLabel", () => {
  it.each([
    ["/game", "/game"],
    ["https://example.com/", "example.com"],
    ["https://example.com/a/b", "example.com/a/b"],
  ])("labels %s as %s", (href, label) => {
    expect(liveLabel(href)).toBe(label);
  });

  it("falls back to the same generic label for missing and malformed URLs", () => {
    expect(liveLabel("not a url")).toBe(liveLabel(undefined));
    expect(liveLabel("not a url")).not.toBe("not a url");
  });
});
