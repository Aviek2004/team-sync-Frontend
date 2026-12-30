import React from "react";
import { NavLink, useLocation } from "react-router";

const NavigationTab = ({ path, relatedPaths = [], title, icon }) => {
  let { pathname } = useLocation();
  let isRelated = relatedPaths.includes(pathname);

  return (
    <NavLink
      className={({ isActive }) =>
        `flex items-center gap-3 border-r-4 py-3 pl-5 pr-4 text-sm font-medium transition [&>svg]:size-5 ${
          isActive || isRelated
            ? "border-[var(--accent)] bg-[var(--hover-bg)] text-[var(--text-primary)]"
            : "border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
        }`
      }
      to={path}
      end
    >
      {icon}
      {title}
    </NavLink>
  );
};

export default NavigationTab;
