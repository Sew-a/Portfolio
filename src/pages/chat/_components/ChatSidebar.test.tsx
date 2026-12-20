import { screen, within } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import ChatGroupPage from "@/src/pages/chat/group/page";
import { makeGroup, signInAs, TOKEN } from "@/src/test/fixtures";
import { renderWithRouter } from "@/src/test/render";
import { mockApi } from "@/src/test/server";
import ChatSidebar from "./ChatSidebar";

const groups = [makeGroup("g1", { name: "Alpha" }), makeGroup("g2", { name: null })];
const sidebar = () => screen.getByRole("complementary", { name: "Your chats" });
const links = () => within(sidebar()).queryAllByRole("link");

describe("ChatSidebar", () => {
  it("links every group, naming unnamed ones by invite code", () => {
    renderWithRouter(<ChatSidebar groups={groups} isLoading={false} />);
    expect(links().map((a) => a.getAttribute("href"))).toEqual(["/chat/g1", "/chat/g2"]);
    expect(links()[1]).toHaveAttribute("title", "Group CODEg2");
  });

  it("switches chats and marks the current one", async () => {
    const { user } = renderWithRouter(<ChatSidebar groups={groups} isLoading={false} />, {
      route: "/chat/g1",
    });
    expect(links()[0]).toHaveAttribute("aria-current", "page");

    await user.click(links()[1]);

    expect(screen.getByTestId("location")).toHaveTextContent("/chat/g2");
    expect(links()[1]).toHaveAttribute("aria-current", "page");
    expect(links()[0]).not.toHaveAttribute("aria-current");
  });

  it("encodes ids in the link", () => {
    renderWithRouter(<ChatSidebar groups={[makeGroup("a/b")]} isLoading={false} />);
    expect(links()[0]).toHaveAttribute("href", "/chat/a%2Fb");
  });

  it("shows no links while loading", () => {
    renderWithRouter(<ChatSidebar groups={groups} isLoading />);
    expect(links()).toHaveLength(0);
    expect(within(sidebar()).getByText(/loading/i)).toBeInTheDocument();
  });
});

const openRoom = () => {
  signInAs();
  mockApi("get", "/groups/g1/messages", () => ({ json: [] }));
  return renderWithRouter(
    <Routes>
      <Route path="/chat/:groupId" element={<ChatGroupPage />} />
    </Routes>,
    { route: "/chat/g1" },
  );
};

describe("ChatSidebar on the room page", () => {
  it("fills from the API on a direct link", async () => {
    const requests = mockApi("get", "/groups", () => ({ json: groups }));
    openRoom();

    expect(await within(sidebar()).findByRole("link", { name: "Alpha" })).toBeInTheDocument();
    expect(links()).toHaveLength(2);
    expect(requests[0].authorization).toBe(`Bearer ${TOKEN}`);
  });

  // BUG: GroupChat ignores the error from useGroups and only passes `!groupsLoaded`, so a
  // failed GET /groups leaves the sidebar on "Loading…" forever with no explanation.
  it.fails("stops loading when the group list cannot be fetched", async () => {
    const requests = mockApi("get", "/groups", () => ({ status: 500, json: {} }));
    openRoom();
    await vi.waitFor(() => expect(requests).toHaveLength(1));

    await vi.waitFor(() =>
      expect(within(sidebar()).queryByText(/loading/i)).not.toBeInTheDocument(),
    );
  });
});
