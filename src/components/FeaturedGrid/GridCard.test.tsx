import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { FeaturedItem } from "@/src/data/portfolioData";
import { renderWithRouter } from "@/src/test/render";
import GridCard from "./GridCard";

const item: FeaturedItem = {
  slug: "x",
  title: "Fixture",
  tagline: "t",
  image: "/shot.png",
  accent: "#fff",
  href: "/work/x",
  tags: ["a"],
  result: "r",
};

const link = (name: string) => screen.queryByRole("link", { name });

describe("GridCard", () => {
  it("opens the case study when the preview image is clicked", async () => {
    const { user } = renderWithRouter(<GridCard item={item} />);
    await user.click(screen.getByRole("img", { hidden: true }));
    expect(screen.getByTestId("location")).toHaveTextContent("/work/x");
  });

  it("keeps the duplicate preview link out of the tab order", async () => {
    const { user } = renderWithRouter(<GridCard item={item} />);
    await user.tab();
    expect(link("Fixture")).toHaveFocus();
  });

  it("has no links at all without a page or public links", () => {
    renderWithRouter(<GridCard item={{ ...item, href: undefined }} />);
    expect(screen.queryAllByRole("link", { hidden: true })).toHaveLength(0);
  });

  it("shows only the links that exist", () => {
    renderWithRouter(<GridCard item={{ ...item, links: { repo: "https://github.com/x" } }} />);
    expect(link("GitHub")).toHaveAttribute("target", "_blank");
    expect(link("Live demo")).not.toBeInTheDocument();
  });

  it("navigates in-app for a live demo on this site", async () => {
    const { user } = renderWithRouter(<GridCard item={{ ...item, links: { live: "/chat" } }} />);
    expect(link("GitHub")).not.toBeInTheDocument();
    await user.click(link("Live demo")!);
    expect(screen.getByTestId("location")).toHaveTextContent("/chat");
  });
});
