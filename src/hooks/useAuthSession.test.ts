import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { getChatSocket } from "@/src/lib/api/socket";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useChatStore } from "@/src/store/useChatStore";
import { makeMessage, signInAs, TOKEN, user } from "@/src/test/fixtures";
import { mockApi } from "@/src/test/server";
import { sockets } from "@/src/test/socket";
import { useAuthSession } from "./useAuthSession";

describe("useAuthSession", () => {
  it("makes no request when signed out", () => {
    // setup.ts fails the test on any request without a handler.
    renderHook(() => useAuthSession());
    expect(useAuthStore.getState().user).toBeNull();
  });

  it("refreshes the stored profile", async () => {
    const requests = mockApi("get", "/users/me", () => ({
      json: { ...user, username: "renamed" },
    }));
    signInAs();

    renderHook(() => useAuthSession());

    await waitFor(() => expect(useAuthStore.getState().user?.username).toBe("renamed"));
    expect(requests[0].authorization).toBe(`Bearer ${TOKEN}`);
  });

  it("clears an expired session", async () => {
    mockApi("get", "/users/me", () => ({ status: 401, json: {} }));
    signInAs();

    renderHook(() => useAuthSession());

    await waitFor(() => expect(useAuthStore.getState().token).toBeNull());
  });

  it("disconnects the socket and wipes chat data on sign-out", async () => {
    mockApi("get", "/users/me", () => ({ json: user }));
    signInAs();
    renderHook(() => useAuthSession());
    getChatSocket(TOKEN);
    act(() => useChatStore.getState().addMessage(makeMessage(1)));
    expect(useChatStore.getState().messagesByGroup.g1).toHaveLength(1);

    act(() => useAuthStore.getState().clearSession());

    expect(sockets[0].disconnected).toBe(true);
    expect(useChatStore.getState().messagesByGroup).toEqual({});
  });
});
