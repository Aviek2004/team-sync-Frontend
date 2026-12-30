import React from "react";
import { LogOut, Menu, Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router";
import { toggleTheme } from "../../../../shared/state/themeSlice";
import { useLogout } from "../../../auth/hooks/useLogout";
import Avatar from "../../../../shared/ui/Avatar";
import PageSearch from "./PageSearch";

const iconButton =
  "flex size-10 shrink-0 items-center justify-center rounded-lg text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]";

const TopNav = ({ isMenuOpen, onOpenMenu }) => {
  let dispatch = useDispatch();
  let logout = useLogout();
  let { mode } = useSelector((store) => store.theme);
  let { employee } = useSelector((store) => store.auth);

  let themeLabel =
    mode === "light" ? "Switch to dark theme" : "Switch to light theme";

  return (
    <header className="flex items-center justify-between gap-3 border-b border-[var(--border-color)] bg-[var(--bg-sidebar)] px-4 py-3 sm:px-6">
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          aria-controls="workspace-menu"
          onClick={onOpenMenu}
          className={`${iconButton} lg:hidden`}
        >
          <Menu size={22} />
        </button>
        <PageSearch />
      </div>

      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <button
          type="button"
          aria-label={themeLabel}
          title={themeLabel}
          onClick={() => dispatch(toggleTheme())}
          className={iconButton}
        >
          {mode === "light" ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <Link
          to={employee?.role === "admin" ? "/home/setting" : "/home/profile"}
          aria-label="Your account"
          className="flex min-w-0 items-center gap-3 rounded-lg p-1 transition hover:bg-[var(--bg-hover)]"
        >
          <Avatar name={employee?.name} src={employee?.avatar} />
          <span className="hidden min-w-0 md:block">
            <span className="block max-w-40 truncate text-sm font-medium">
              {employee?.name}
            </span>
            <span className="block text-xs capitalize text-[var(--text-muted)]">
              {employee?.role}
            </span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => logout.mutate()}
          disabled={logout.isPending}
          className="flex shrink-0 items-center gap-2 rounded-lg border border-[var(--border-color)] px-3 py-2.5 text-sm font-medium transition hover:bg-[var(--bg-hover)] disabled:cursor-wait disabled:opacity-60 sm:px-4"
        >
          <LogOut size={17} />
          <span className="sr-only sm:not-sr-only">
            {logout.isPending ? "Signing out..." : "Log out"}
          </span>
        </button>
      </div>
    </header>
  );
};

export default TopNav;
