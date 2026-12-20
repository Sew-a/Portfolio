import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";

function LocationProbe() {
  return <div data-testid="location">{useLocation().pathname}</div>;
}

/** Renders inside a memory router and exposes the current path as `location`. */
export function renderWithRouter(ui: React.ReactNode, { route = "/" } = {}) {
  return {
    user: userEvent.setup(),
    ...render(
      <MemoryRouter initialEntries={[route]}>
        {ui}
        <LocationProbe />
      </MemoryRouter>,
    ),
  };
}
