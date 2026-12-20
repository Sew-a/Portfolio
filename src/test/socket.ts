/** In-memory stand-in for a socket.io-client Socket. */
export class FakeSocket {
  connected = false;
  disconnected = false;
  emitted: { event: string; payload: unknown }[] = [];
  private listeners = new Map<string, Set<(payload?: unknown) => void>>();

  constructor(
    public url: string,
    public options: { auth: { token: string } },
  ) {}

  on(event: string, listener: (payload?: unknown) => void) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event)!.add(listener);
    return this;
  }

  off(event: string, listener: (payload?: unknown) => void) {
    this.listeners.get(event)?.delete(listener);
    return this;
  }

  emit(event: string, payload: unknown) {
    this.emitted.push({ event, payload });
    return this;
  }

  disconnect() {
    this.connected = false;
    this.disconnected = true;
    return this;
  }

  listenerCount(event: string) {
    return this.listeners.get(event)?.size ?? 0;
  }

  /** Simulates an event coming from the server. */
  receive(event: string, payload?: unknown) {
    if (event === "connect") this.connected = true;
    this.listeners.get(event)?.forEach((listener) => listener(payload));
  }
}

export const sockets: FakeSocket[] = [];

export function fakeIo(url: string, options: { auth: { token: string } }) {
  const socket = new FakeSocket(url, options);
  sockets.push(socket);
  return socket;
}
