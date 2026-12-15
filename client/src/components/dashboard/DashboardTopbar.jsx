import { Bell, ChevronDown, LogOut, Menu } from "lucide-react";
import { useState } from "react";
import { DEMO_NOTIFICATIONS } from "../../data/dashboardData.js";
import { getUserInitials } from "../../utils/userHelpers.js";

/**
 * Sticky dashboard topbar with mobile menu button, section title,
 * demo notification popover, authenticated user pill, and sign out action.
 */
export default function DashboardTopbar({
  title,
  subtitle,
  user,
  onOpenMobileSidebar,
  onOpenProfile,
  onLogout,
}) {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const displayName = user?.fullName || "Student";
  const displayEmail = user?.email || "";
  const initials = getUserInitials(displayName);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-zinc-950/85 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Mobile Menu Button + Page Title */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Open dashboard navigation"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-300 transition hover:border-indigo-500/40 hover:text-white lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-lg font-semibold tracking-tight text-white sm:text-xl">
                {title}
              </h1>
              <span className="hidden rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2 py-0.5 text-[10px] font-medium text-indigo-300 sm:inline-flex">
                Sample Metrics
              </span>
            </div>
            <p className="hidden truncate text-xs text-zinc-400 sm:block">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Right: Notifications, Authenticated User Pill & Logout */}
        <div className="relative flex shrink-0 items-center gap-2 sm:gap-3">
          {/* Notification Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotificationsOpen((prev) => !prev)}
              aria-expanded={notificationsOpen}
              aria-label="Toggle demo notifications"
              className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-zinc-900 text-zinc-300 transition hover:border-indigo-500/40 hover:text-white"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-indigo-400" />
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl border border-white/10 bg-zinc-900 p-3 shadow-2xl shadow-black/70 sm:w-80">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-xs font-semibold text-white">
                    Notifications (Demo)
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotificationsOpen(false)}
                    className="cursor-pointer text-[11px] font-medium text-indigo-400 hover:text-indigo-300"
                  >
                    Close
                  </button>
                </div>
                <ul className="mt-2.5 space-y-2">
                  {DEMO_NOTIFICATIONS.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl border border-white/5 bg-zinc-950/80 p-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-medium text-zinc-100">
                          {item.title}
                        </p>
                        <span className="text-[10px] text-zinc-500">
                          {item.time}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Authenticated User Profile Pill */}
          <button
            type="button"
            onClick={() => {
              setNotificationsOpen(false);
              onOpenProfile();
            }}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-xl border border-white/10 bg-zinc-900/90 px-2.5 py-1.5 text-left transition hover:border-indigo-500/40 hover:bg-zinc-900"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white">
              {initials}
            </span>
            <div className="hidden max-w-[140px] sm:block">
              <p className="truncate text-xs font-semibold text-white">
                {displayName}
              </p>
              <p className="truncate text-[10px] text-zinc-400">
                {displayEmail}
              </p>
            </div>
            <ChevronDown
              className="hidden h-3.5 w-3.5 text-zinc-400 sm:block"
              aria-hidden="true"
            />
          </button>

          {/* Sign Out Button */}
          <button
            type="button"
            onClick={onLogout}
            aria-label="Sign out"
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-900 px-3 text-xs font-medium text-zinc-300 transition hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-200"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Sign Out</span>
          </button>
        </div>
      </div>
    </header>
  );
}
