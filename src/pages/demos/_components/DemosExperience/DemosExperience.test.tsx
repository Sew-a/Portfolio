import { screen } from "@testing-library/react";
import { useEffect } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderWithRouter } from "@/src/test/render";
import DemosExperience from "./DemosExperience";

const federation = vi.hoisted(() => ({ loadRemote: vi.fn() }));

vi.mock("@module-federation/runtime", () => ({
  getInstance: () => null,
  init: () => ({ loadRemote: federation.loadRemote }),
}));

const remoteUnmounted = vi.fn();
function FakeRemote() {
  useEffect(() => remoteUnmounted, []);
  return <button>remote canvas</button>;
}

const openCanvas = () => screen.getByRole("button", { name: "Open Canvas" });
const back = () => screen.findByRole("button", { name: /All demos/ });
const remote = () => screen.findByRole("button", { name: "remote canvas" });

describe("DemosExperience", () => {
  beforeEach(() => {
    federation.loadRemote.mockReset().mockResolvedValue({ default: FakeRemote });
    remoteUnmounted.mockReset();
  });

  it.each([
    ["Play The Trip", "/game"],
    ["Open Chat", "/chat"],
  ])("'%s' navigates to %s", async (name, path) => {
    const { user } = renderWithRouter(<DemosExperience />, { route: "/demos" });
    await user.click(screen.getByRole("link", { name }));
    expect(screen.getByTestId("location")).toHaveTextContent(path);
  });

  it("does not load the remote until the canvas is opened", () => {
    renderWithRouter(<DemosExperience />);
    expect(federation.loadRemote).not.toHaveBeenCalled();
  });

  it("opens the canvas in place and mounts the remote module", async () => {
    const { user } = renderWithRouter(<DemosExperience />, { route: "/demos" });

    await user.click(openCanvas());

    expect(await remote()).toBeVisible();
    expect(federation.loadRemote).toHaveBeenCalledWith("demos/DemosApp");
    expect(screen.queryByRole("link", { name: "Open Chat" })).not.toBeInTheDocument();
    expect(screen.getByTestId("location")).toHaveTextContent("/demos");
  });

  it("shows a loading state while the remote is on its way", async () => {
    federation.loadRemote.mockReturnValue(new Promise(() => {}));
    const { user } = renderWithRouter(<DemosExperience />);

    await user.click(openCanvas());

    expect(await screen.findByText(/loading/i)).toBeInTheDocument();
  });

  it("goes back to the list and unmounts the remote", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { user } = renderWithRouter(<DemosExperience />);
    await user.click(openCanvas());
    await remote();

    await user.click(await back());

    expect(await screen.findByRole("button", { name: "Open Canvas" })).toBeInTheDocument();
    await vi.waitFor(() => expect(remoteUnmounted).toHaveBeenCalled());
    expect(screen.queryByRole("button", { name: "remote canvas" })).not.toBeInTheDocument();
  });

  // BUG: useRemoteComponent calls root.unmount() synchronously inside an effect cleanup, so
  // leaving the canvas makes React log "Attempted to synchronously unmount a root while
  // React was already rendering".
  it.fails("leaves the canvas without React errors", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const { user } = renderWithRouter(<DemosExperience />);
    await user.click(openCanvas());
    await remote();

    await user.click(await back());
    await screen.findByRole("button", { name: "Open Canvas" });

    expect(error).not.toHaveBeenCalled();
  });

  it("shows the failure reason when the remote is unreachable, and can still go back", async () => {
    federation.loadRemote.mockRejectedValue(new Error("remoteEntry unreachable"));
    const { user } = renderWithRouter(<DemosExperience />);

    await user.click(openCanvas());
    expect(await screen.findByText("remoteEntry unreachable")).toBeInTheDocument();
    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();

    await user.click(await back());
    expect(await screen.findByRole("button", { name: "Open Canvas" })).toBeInTheDocument();
  });

  it("reports a remote without a default export", async () => {
    federation.loadRemote.mockResolvedValue({});
    const { user } = renderWithRouter(<DemosExperience />);

    await user.click(openCanvas());

    expect(await screen.findByText(/no default export/)).toBeInTheDocument();
  });
});
