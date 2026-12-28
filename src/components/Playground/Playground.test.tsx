import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { Component } from "react";
import { describe, expect, it, onTestFinished, vi } from "vitest";
import { deferred, server } from "@/src/test/server";
import { PRODUCTS_API_URL } from "./constants";
import PlaygroundPage from "./Playground";

const product = (id: number, title: string, category: string) => ({
  id,
  title,
  category,
  price: id,
  image: `https://example.com/${id}.png`,
});
const PRODUCTS = [
  product(1, "Red shirt", "clothing"),
  product(2, "Blue shirt", "clothing"),
  product(3, "Gold ring", "jewelery"),
];

const serveProducts = () =>
  server.use(http.get(PRODUCTS_API_URL, () => HttpResponse.json(PRODUCTS)));

/** Keeps a render crash inside the test that caused it. */
class Boundary extends Component<{ children: React.ReactNode }, { crashed: boolean }> {
  state = { crashed: false };
  static getDerivedStateFromError() {
    return { crashed: true };
  }
  render() {
    return this.state.crashed ? null : this.props.children;
  }
}

const renderPlayground = () => {
  const client = new QueryClient({ defaultOptions: { queries: { retryDelay: 0 } } });
  return {
    user: userEvent.setup(),
    ...render(
      <QueryClientProvider client={client}>
        <Boundary>
          <PlaygroundPage />
        </Boundary>
      </QueryClientProvider>,
    ),
  };
};

const search = () => screen.getByRole("combobox");
const shown = () => screen.queryAllByRole("heading", { level: 3 }).map((h) => h.textContent);
const loaded = () => waitFor(() => expect(shown()).toHaveLength(3));

describe("Playground", () => {
  it("filters by title or category after a pause in typing", async () => {
    serveProducts();
    const { user } = renderPlayground();
    await loaded();

    await user.type(search(), "JEWEL");
    expect(shown()).toHaveLength(3);
    await waitFor(() => expect(shown()).toEqual(["Gold ring"]));

    await user.clear(search());
    await loaded();
  });

  it("searches at once on the Search button", async () => {
    serveProducts();
    const { user } = renderPlayground();
    await loaded();

    await user.type(search(), "shirt");
    await user.click(screen.getByRole("button", { name: "Search" }));

    expect(shown()).toEqual(["Red shirt", "Blue shirt"]);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("picks a suggestion with the arrow keys and Enter", async () => {
    serveProducts();
    const { user } = renderPlayground();
    await loaded();

    await user.type(search(), "shirt");
    await user.keyboard("{ArrowDown}{ArrowDown}");
    expect(screen.getByRole("option", { selected: true })).toHaveTextContent("Blue shirt");
    await user.keyboard("{Enter}");

    expect(search()).toHaveValue("Blue shirt");
    expect(shown()).toEqual(["Blue shirt"]);
  });

  // Bug: with nothing selected the index is -1, so ArrowUp lands one above the last suggestion.
  it.fails("selects the last suggestion on the first ArrowUp", async () => {
    serveProducts();
    const { user } = renderPlayground();
    await loaded();

    await user.type(search(), "shirt");
    await user.keyboard("{ArrowUp}");

    expect(screen.getByRole("option", { selected: true })).toHaveTextContent("Blue shirt");
  });

  it("closes the suggestions on Escape", async () => {
    serveProducts();
    const { user } = renderPlayground();
    await loaded();

    await user.type(search(), "ring");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    await user.keyboard("{Escape}");

    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("reports an unreadable response", async () => {
    server.use(http.get(PRODUCTS_API_URL, () => new HttpResponse("<html>", { status: 503 })));
    renderPlayground();

    expect(await screen.findByText(/^Error:/)).toBeInTheDocument();
  });

  // Bug: queryFn in useProductSearch.ts ignores res.ok, so a JSON error body is treated as
  // the product list and `products.map` throws while rendering.
  it.fails("reports a server error that has a JSON body", async () => {
    // React reports the crash on the window and the console even though it is caught.
    vi.spyOn(console, "error").mockImplementation(() => {});
    const swallow = (event: ErrorEvent) => event.preventDefault();
    window.addEventListener("error", swallow);
    onTestFinished(() => window.removeEventListener("error", swallow));
    server.use(
      http.get(PRODUCTS_API_URL, () => HttpResponse.json({ message: "down" }, { status: 500 })),
    );
    renderPlayground();

    expect(await screen.findByText(/^Error:/)).toBeInTheDocument();
  });

  // Bug: results are computed only when the debounced text changes, so a search typed
  // before the products arrive stays empty after they do.
  it.fails("applies a search typed while the products were loading", async () => {
    const gate = deferred();
    server.use(
      http.get(PRODUCTS_API_URL, async () => {
        await gate.promise;
        return HttpResponse.json(PRODUCTS);
      }),
    );
    const { user } = renderPlayground();

    await user.type(search(), "ring");
    await screen.findByText(/loading/i);
    await new Promise((resolve) => setTimeout(resolve, 600));
    gate.release();

    await waitFor(() => expect(shown()).toEqual(["Gold ring"]));
  });
});
