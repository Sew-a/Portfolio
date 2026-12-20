import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FEATURED_WORK } from "@/src/data/portfolioData";
import { renderWithRouter } from "@/src/test/render";
import FeaturedGrid from "./FeaturedGrid";

const location = () => screen.getByTestId("location").textContent;
const cardHeadings = () => screen.getAllByRole("heading", { level: 4 });

describe("FeaturedGrid", () => {
  it("renders one card per featured item", () => {
    renderWithRouter(<FeaturedGrid />);
    expect(cardHeadings()).toHaveLength(FEATURED_WORK.length);
  });

  it("links every card with a page to it, from both the title and the preview", () => {
    renderWithRouter(<FeaturedGrid />);
    cardHeadings().forEach((heading, i) => {
      const { href } = FEATURED_WORK[i];
      if (!href) return expect(within(heading).queryByRole("link")).not.toBeInTheDocument();
      expect(within(heading).getByRole("link")).toHaveAttribute("href", href);
    });
    const previews = screen.getAllByRole("img", { hidden: true }).map((img) => img.closest("a")?.getAttribute("href"));
    expect(previews).toEqual(FEATURED_WORK.map((item) => item.href));
  });

  it("navigates to a case study from its title", async () => {
    const { user } = renderWithRouter(<FeaturedGrid />);
    await user.click(within(cardHeadings()[0]).getByRole("link"));
    expect(location()).toBe(FEATURED_WORK[0].href);
  });

  it("navigates to the full work list", async () => {
    const { user } = renderWithRouter(<FeaturedGrid />);
    await user.click(screen.getByRole("link", { name: /see all/i }));
    expect(location()).toBe("/work");
  });
});
