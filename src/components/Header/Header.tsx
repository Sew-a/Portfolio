import { Link } from "react-router-dom";
import { useAppStore } from "@/src/store/useAppStore";
import { useAuthStore } from "@/src/store/useAuthStore";
import { paths } from "@/src/routes/mainRoutes";
import { UserMenu } from "@/src/components/Auth";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useHeaderState } from "./useHeaderState";
import { headerRoutes, HEADER_BRAND, THEME_SWITCH_LABEL, isActiveRoute } from "./constants";
import "./styles.scss";

export default function Header() {
  const { pathname, isOpen, isScrolled, toggleMenu, closeMenu } = useHeaderState();
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const isSignedIn = useAuthStore((s) => !!s.user);
  // Only the chat needs an account; elsewhere "Sign in" makes the whole site look gated.
  const showUserMenu = isSignedIn || pathname.startsWith(paths.chat);

  return (
    <header
      className={`header ${isScrolled ? "header--scrolled" : ""} ${isOpen ? "header--menu-open" : ""}`}
    >
      <div className="header__inner">
        <div className="header__logo">
          <Link
            to={paths.home}
            className="header__logo-link"
            aria-label={`${HEADER_BRAND}, go to main page`}
            // Already on the main page, the route doesn't change, so scroll up by hand.
            onClick={() => {
              closeMenu();
              window.scrollTo({ top: 0 });
            }}
          >
            {HEADER_BRAND}
          </Link>
        </div>
        <nav className={`header__nav ${isOpen ? "header__nav--open" : ""}`}>
          {headerRoutes.map((route) => (
            <Link
              key={route.path}
              to={route.path}
              onClick={closeMenu}
              className={`header__nav-link ${isActiveRoute(pathname, route.path) ? "active" : ""}`}
            >
              {route.name}
            </Link>
          ))}
          <button
            type="button"
            className="header__nav-link header__switch"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Moon size={15} aria-hidden="true" /> : <Sun size={15} aria-hidden="true" />}
            {THEME_SWITCH_LABEL}
          </button>
        </nav>

        <div className="header__controls">
          {showUserMenu && <UserMenu />}
        </div>

        <div className="header__mobile-auth">
          {showUserMenu && <UserMenu />}
        </div>

        <button
          className="header__menu-btn"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}