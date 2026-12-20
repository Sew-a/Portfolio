import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ChatPage from "@/src/pages/chat/page";
import { makeGroup, signInAs } from "@/src/test/fixtures";
import { renderWithRouter } from "@/src/test/render";
import { mockApi } from "@/src/test/server";

const member = { id: "1", userId: "u1", groupId: "g1", joinedAt: "2026-01-01" };

describe("GroupList in the lobby", () => {
  it("lists the groups from the API and opens the one clicked", async () => {
    signInAs();
    mockApi("get", "/groups", () => ({
      json: [makeGroup("g1", { members: [member, { ...member, id: "2" }] }), makeGroup("g2")],
    }));
    const { user } = renderWithRouter(<ChatPage />, { route: "/chat" });

    const first = await screen.findByRole("link", { name: /Room g1/ });
    expect(first).toHaveTextContent("2 members");
    expect(screen.getByRole("link", { name: /Room g2/ })).not.toHaveTextContent("members");

    await user.click(first);
    expect(screen.getByTestId("location")).toHaveTextContent("/chat/g1");
  });

  it("shows an error, with the forms still usable, when loading fails", async () => {
    signInAs();
    mockApi("get", "/groups", () => ({ status: 500, json: { message: "Database down" } }));
    renderWithRouter(<ChatPage />, { route: "/chat" });

    expect(await screen.findByRole("alert")).toHaveTextContent("Database down");
    expect(screen.getByRole("button", { name: "Join" })).toBeEnabled();
  });
});
