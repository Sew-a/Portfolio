import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterAll, afterEach, beforeAll, expect, vi } from "vitest";
import { disconnectChatSocket } from "@/src/lib/api/socket";
import { useAppStore } from "@/src/store/useAppStore";
import { useAuthStore } from "@/src/store/useAuthStore";
import { useChatStore } from "@/src/store/useChatStore";
import { server } from "./server";
import { sockets } from "./socket";

// No test ever opens a real connection; socket.ts itself stays real.
vi.mock("socket.io-client", async () => ({ io: (await import("./socket")).fakeIo }));

const initialApp = useAppStore.getState();
const initialAuth = useAuthStore.getState();
const initialChat = useChatStore.getState();

const unhandled: string[] = [];

beforeAll(() => {
  server.listen({
    onUnhandledRequest: (request, print) => {
      unhandled.push(`${request.method} ${request.url}`);
      print.error();
    },
  });
});

afterEach(() => {
  cleanup();
  server.resetHandlers();
  disconnectChatSocket();
  sockets.length = 0;
  useAppStore.setState(initialApp, true);
  useAuthStore.setState(initialAuth, true);
  useChatStore.setState(initialChat, true);
  localStorage.clear();
  document.head.innerHTML = "";
  expect(unhandled.splice(0), "requests without an MSW handler").toEqual([]);
});

afterAll(() => server.close());
