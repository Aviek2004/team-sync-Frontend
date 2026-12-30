import React, { Suspense, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Outlet, useLocation } from "react-router";
import AsideNav from "../../features/dashboard/ui/components/AsideNav";
import TopNav from "../../features/dashboard/ui/components/TopNav";
import PageLoader from "../../shared/ui/PageLoader";

const DashboardLayout = () => {
  let { mode } = useSelector((store) => store.theme);
  let { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("light", mode === "light");
    return () => document.body.classList.remove("light");
  }, [mode]);

  // the drawer closes after navigating
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handler = (e) => e.key === "Escape" && setIsMenuOpen(false);
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isMenuOpen]);

  return (
    <div className="flex h-dvh overflow-hidden bg-[var(--bg-main)]">
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      <aside
        id="workspace-menu"
        className={`fixed inset-y-0 left-0 z-40 w-64 overflow-y-auto border-r border-[var(--border-color)] bg-[var(--bg-sidebar)] transition-[translate,visibility] duration-200 lg:visible lg:static lg:shrink-0 lg:translate-x-0 ${
          isMenuOpen ? "visible translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <AsideNav onClose={() => setIsMenuOpen(false)} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNav isMenuOpen={isMenuOpen} onOpenMenu={() => setIsMenuOpen(true)} />

        <main className="min-h-0 flex-1 overflow-y-auto">
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
