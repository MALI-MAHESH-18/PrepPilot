import { ArrowLeft, Compass, Layers, LogIn, UserPlus, X } from "lucide-react";
import { Link } from "react-router-dom";
import { DASHBOARD_NAV_ITEMS } from "../../data/dashboardData.js";

/**
 * Responsive dashboard sidebar: fixed on desktop (lg+) and slide-over drawer on mobile.
 */
export default function DashboardSidebar({
  activeSection,
  onSelectSection,
  mobileOpen,
  onCloseMobile,
}) {
  function handleNavClick(sectionId) {
    onSelectSection(sectionId);
    onCloseMobile();
  }

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          aria-hidden="true"
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar Panel */}
      <aside
        aria-label="Dashboard navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/10 bg-zinc-950 transition-transform duration-200 ease-out lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <Link
            to="/"
            onClick={onCloseMobile}
            className="inline-flex items-center gap-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/20 ring-1 ring-white/15">
              <Compass className="h-5 w-5 text-white" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold tracking-tight text-white">
              Prep<span className="text-indigo-400">Pilot</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-400 transition hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Demo Mode Banner */}
        <div className="px-4 pt-4">
          <div className="flex items-center gap-2 rounded-xl border border-indigo-500/25 bg-indigo-500/10 px-3 py-2 text-[11px] font-medium text-indigo-300">
            <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Phase 4 • Frontend Demo Data</span>
          </div>
        </div>

        {/* Main Navigation Items */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-1.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
            Workspace
          </p>
          {DASHBOARD_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? "bg-gradient-to-r from-indigo-500/20 to-violet-500/15 text-white ring-1 ring-indigo-500/40"
                    : "text-zinc-400 hover:bg-white/5 hover:text-zinc-100"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? "text-indigo-400" : "text-zinc-500"
                  }`}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Route Links */}
        <div className="border-t border-white/10 p-3">
          <p className="px-3 pb-1.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
            Pages
          </p>
          <div className="space-y-1">
            <Link
              to="/"
              onClick={onCloseMobile}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Landing Page
            </Link>
            <Link
              to="/login"
              onClick={onCloseMobile}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
              Login Demo
            </Link>
            <Link
              to="/register"
              onClick={onCloseMobile}
              className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
              Register Demo
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
