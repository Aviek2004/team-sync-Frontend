import React from "react";

import NavigationTab from "./NavigationTab";
import { X } from "lucide-react";
import { useSelector } from "react-redux";
import {
  adminNavigation,
  employeeNavigation,
} from "../../../../app/constants/navigations";

const AsideNav = ({ onClose }) => {
  let { employee } = useSelector((store) => store.auth);

  let navigations =
    employee?.role === "admin" ? adminNavigation : employeeNavigation;

  return (
    <div className="pb-6">
      <div className="flex items-start justify-between p-5">
        <div className="flex flex-col gap-1">
          <p className="text-2xl font-semibold text-[var(--accent)]">team-sync</p>
          <p className="text-sm text-[var(--text-secondary)]">
            Enterprise workspace
          </p>
        </div>

        <button
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] lg:hidden"
        >
          <X size={20} />
        </button>
      </div>

      <nav aria-label="Main" className="flex flex-col gap-1">
        {navigations.map((route) => (
          <NavigationTab
            key={route.path}
            path={route.path}
            relatedPaths={route.relatedPaths}
            icon={route.icon}
            title={route.title}
          />
        ))}
      </nav>
    </div>
  );
};

export default AsideNav;
