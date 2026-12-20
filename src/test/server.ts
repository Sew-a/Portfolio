import { http, HttpResponse, type JsonBodyType } from "msw";
import { setupServer } from "msw/node";

export const server = setupServer();

/** The dev REST base (Vite proxy), resolved against the jsdom origin. */
export const api = (path: string) => `http://localhost:3000/chat-api${path}`;

export interface SentRequest {
  method: string;
  path: string;
  search: string;
  authorization: string | null;
  contentType: string | null;
  body: unknown;
}

type Method = "get" | "post" | "patch";

/** Registers a handler and returns the list of requests it received. */
export function mockApi(
  method: Method,
  path: string,
  respond: (
    request: SentRequest,
  ) => { status?: number; json?: JsonBodyType } | Promise<{ status?: number; json?: JsonBodyType }>,
) {
  const requests: SentRequest[] = [];
  server.use(
    http[method](api(path), async ({ request }) => {
      const url = new URL(request.url);
      const contentType = request.headers.get("content-type");
      let body: unknown = null;
      if (contentType?.includes("application/json")) body = await request.json();
      else if (contentType?.includes("multipart/form-data")) body = await request.formData();

      const sent: SentRequest = {
        method: request.method,
        path: url.pathname.replace(/^\/chat-api/, ""),
        search: url.search,
        authorization: request.headers.get("authorization"),
        contentType,
        body,
      };
      requests.push(sent);
      const { status = 200, json = null } = await respond(sent);
      return HttpResponse.json(json, { status });
    }),
  );
  return requests;
}

/** A response that stays pending until `release()` is called, to observe loading states. */
export function deferred() {
  let release!: () => void;
  const promise = new Promise<void>((resolve) => (release = resolve));
  return { promise, release };
}
