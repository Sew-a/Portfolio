import type { AuthMode } from "@/src/store/types";

export const AUTH_TABS: { mode: AuthMode; label: string; title: string }[] = [
  { mode: "signin", label: "Sign in", title: "Welcome back" },
  { mode: "signup", label: "Sign up", title: "Create an account" },
];

// Mirrors the backend SignupDto / UpdateProfileDto limits.
export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 128;
export const USERNAME_MIN_LENGTH = 2;
export const USERNAME_MAX_LENGTH = 32;
