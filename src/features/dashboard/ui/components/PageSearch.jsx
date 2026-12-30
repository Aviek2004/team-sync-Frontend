import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { Search } from "lucide-react";
import {
  adminNavigation,
  employeeNavigation,
} from "../../../../app/constants/navigations";

// jumps to a workspace page by name
const PageSearch = () => {
  let navigate = useNavigate();
  let { employee } = useSelector((store) => store.auth);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  let pages = employee?.role === "admin" ? adminNavigation : employeeNavigation;
  let text = query.trim().toLowerCase();
  let matches = text
    ? pages.filter((page) => page.title.toLowerCase().includes(text))
    : [];

  const openPage = (page) => {
    if (!page) return;
    setQuery("");
    navigate(page.path);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") openPage(matches[activeIndex]);
    if (e.key === "Escape") setQuery("");
    if (!matches.length || !["ArrowDown", "ArrowUp"].includes(e.key)) return;

    e.preventDefault();
    let step = e.key === "ArrowDown" ? 1 : -1;
    setActiveIndex((index) => (index + step + matches.length) % matches.length);
  };

  return (
    <div
      className="relative hidden w-full max-w-xs sm:block"
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setQuery("")}
    >
      <Search
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
      />
      <input
        type="text"
        role="combobox"
        aria-label="Go to page"
        aria-expanded={Boolean(text)}
        aria-controls="page-search-results"
        aria-activedescendant={
          matches.length ? `page-search-${activeIndex}` : undefined
        }
        placeholder="Go to page..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActiveIndex(0);
        }}
        onKeyDown={handleKeyDown}
        className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] py-2.5 pl-10 pr-3 text-sm text-[var(--text-primary)] outline-none transition placeholder:text-[var(--text-muted)] focus:border-[var(--accent)]"
      />

      {text && (
        <ul
          id="page-search-results"
          role="listbox"
          className="absolute inset-x-0 top-full z-30 mt-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-1.5 shadow-[var(--shadow-md)]"
        >
          {matches.map((page, index) => (
            <li
              key={page.path}
              id={`page-search-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              onMouseDown={(e) => {
                e.preventDefault();
                openPage(page);
              }}
              onMouseEnter={() => setActiveIndex(index)}
              className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm [&>svg]:size-4 ${
                index === activeIndex ? "bg-[var(--bg-hover)]" : ""
              }`}
            >
              {page.icon}
              {page.title}
            </li>
          ))}
          {!matches.length && (
            <li className="px-3 py-2.5 text-sm text-[var(--text-muted)]">
              No matching page
            </li>
          )}
        </ul>
      )}
    </div>
  );
};

export default PageSearch;
