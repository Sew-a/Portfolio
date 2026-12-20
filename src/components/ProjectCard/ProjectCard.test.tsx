import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Project } from "@/src/data/portfolioData";
import { renderWithRouter } from "@/src/test/render";
import ProjectCard from "./ProjectCard";

const items = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => `${prefix}-${i}`);

const project: Project = {
  slug: "demo-app",
  title: "Fixture project",
  tagline: "t",
  summary: "s",
  description: "d",
  role: "r",
  year: "2026",
  image: "https://res.cloudinary.com/dlggumsot/image/upload/v1/shot.png",
  imageAlt: "fixture screenshot",
  accent: "#fff",
  icon: "Bot",
  links: { live: "https://example.com/app", repo: "https://github.com/x/y" },
  techStack: items("tech", 15),
  highlights: items("point", 7),
  architecture: [],
  features: [],
};

const location = () => screen.getByTestId("location").textContent;
const link = (name: string) => screen.getByRole("link", { name });

describe("ProjectCard links", () => {
  it("navigates to the case study", async () => {
    const { user } = renderWithRouter(<ProjectCard project={project} />);
    await user.click(link("Case study"));
    expect(location()).toBe("/work/demo-app");
  });

  it("opens an external live demo and the repo in a new tab", () => {
    renderWithRouter(<ProjectCard project={project} />);

    for (const [name, href] of [
      ["Live demo", project.links.live!],
      ["GitHub", project.links.repo],
    ]) {
      expect(link(name)).toHaveAttribute("href", href);
      expect(link(name)).toHaveAttribute("target", "_blank");
      expect(link(name)).toHaveAttribute("rel", "noreferrer");
    }
    expect(screen.getByText("example.com/app")).toBeInTheDocument();
  });

  it("navigates in-app for a live demo hosted on this site", async () => {
    const { user } = renderWithRouter(
      <ProjectCard project={{ ...project, links: { ...project.links, live: "/game" } }} />,
    );

    expect(link("Live demo")).not.toHaveAttribute("target");
    await user.click(link("Live demo"));
    expect(location()).toBe("/game");
  });

  it("has no live link when the project is not deployed", () => {
    renderWithRouter(<ProjectCard project={{ ...project, links: { repo: "https://github.com/x/y" } }} />);
    expect(screen.queryByRole("link", { name: "Live demo" })).not.toBeInTheDocument();
    expect(link("GitHub")).toBeInTheDocument();
  });
});

describe("ProjectCard content limits", () => {
  const shown = (prefix: string) => screen.queryAllByText(new RegExp(`^${prefix}-\\d+$`)).length;

  it("truncates highlights and tech in the compact card", () => {
    renderWithRouter(<ProjectCard project={project} />);
    expect(within(screen.getByRole("list")).getAllByRole("listitem")).toHaveLength(4);
    expect(shown("tech")).toBe(7);
  });

  it("shows more in the detailed card", () => {
    renderWithRouter(<ProjectCard project={project} detailed />);
    expect(shown("point")).toBe(5);
    expect(shown("tech")).toBe(12);
  });

  it("requests a resized screenshot from Cloudinary", () => {
    renderWithRouter(<ProjectCard project={project} />);
    expect(screen.getByRole("img", { name: "fixture screenshot" })).toHaveAttribute(
      "src",
      "https://res.cloudinary.com/dlggumsot/image/upload/f_auto,q_auto,w_720,h_450,c_limit/v1/shot.png",
    );
  });
});
