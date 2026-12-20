import type { ChatGroup, ChatMessage, ChatUser } from "@/src/lib/api/schemas";
import { useAuthStore } from "@/src/store/useAuthStore";

export const TOKEN = "test-token";

export const user: ChatUser = {
  id: "u1",
  email: "ada@example.com",
  username: "ada",
  avatarUrl: null,
};

export const signInAs = (overrides: Partial<ChatUser> = {}) =>
  useAuthStore.getState().setSession(TOKEN, { ...user, ...overrides });

export const makeGroup = (id: string, overrides: Partial<ChatGroup> = {}): ChatGroup => ({
  id,
  name: `Room ${id}`,
  inviteCode: `CODE${id}`,
  createdAt: "2026-01-01T00:00:00.000Z",
  ...overrides,
});

export const makeMessage = (n: number, overrides: Partial<ChatMessage> = {}): ChatMessage => ({
  id: `m${n}`,
  groupId: "g1",
  userId: "u2",
  content: `message ${n}`,
  imageUrl: null,
  createdAt: new Date(Date.UTC(2026, 0, 1, 12, n)).toISOString(),
  user: { id: "u2", username: "grace", avatarUrl: null },
  ...overrides,
});

export const imageFile = (name = "face.png", type = "image/png", size = 4) => {
  const file = new File(["data"], name, { type });
  Object.defineProperty(file, "size", { value: size });
  return file;
};
