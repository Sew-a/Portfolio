import { routeNames, paths } from "@/src/routes/mainRoutes";

export const headerRoutes = routeNames;

export const HEADER_BRAND = "SEV";
export const THEME_SWITCH_LABEL = "Switch";

export const SCROLL_THRESHOLD = 20;
/** Exact match, or a nested path of a non-root route (e.g. /chat/:groupId → Chat). */
export const isActiveRoute = (pathname: string, path: string) =>
  pathname === path || (path !== paths.home && pathname.startsWith(`${path}/`));
