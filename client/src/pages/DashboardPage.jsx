import { useState } from "react";
import { useNavigate } from "react-router-dom";
import HealthStatusCard from "../components/HealthStatusCard.jsx";
import DashboardSidebar from "../components/dashboard/DashboardSidebar.jsx";
import DashboardSubSectionView from "../components/dashboard/DashboardSubSectionView.jsx";
import DashboardTopbar from "../components/dashboard/DashboardTopbar.jsx";
import DsaProgressCard from "../components/dashboard/DsaProgressCard.jsx";
import KpiCard from "../components/dashboard/KpiCard.jsx";
import RecentApplicationsCard from "../components/dashboard/RecentApplicationsCard.jsx";
import UpcomingActivityCard from "../components/dashboard/UpcomingActivityCard.jsx";
import {
  DASHBOARD_KPIS,
  DASHBOARD_NAV_ITEMS,
} from "../data/dashboardData.js";
import { useAuth } from "../hooks/useAuth.js";

/**
 * Protected Student Dashboard page.
 * User authentication is backed by MongoDB + JWT; prep metrics remain Phase 4 demo data until Phase 6.
 */
export default function DashboardPage({
  status,
  healthData,
  errorMessage,
  onRetryHealth,
}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("dashboard");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const currentNavItem =
    DASHBOARD_NAV_ITEMS.find((item) => item.id === activeSection) ||
    DASHBOARD_NAV_ITEMS[0];

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <DashboardSidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onLogout={handleLogout}
      />

      <div className="flex min-h-screen flex-col lg:pl-64">
        <DashboardTopbar
          title={currentNavItem.title}
          subtitle={currentNavItem.subtitle}
          user={user}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onOpenProfile={() => setActiveSection("profile")}
          onLogout={handleLogout}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {/* Status Banner */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-indigo-500/25 bg-gradient-to-r from-indigo-500/10 via-violet-500/10 to-transparent px-4 py-3 text-xs text-zinc-300">
            <span>
              <strong className="font-semibold text-indigo-300">
                Welcome, {user?.fullName || "Student"}:
              </strong>{" "}
              Your account session is live. Prep metrics, applications, DSA
              progress, and tasks below remain sample data until Phase 6.
            </span>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
              Auth Active
            </span>
          </div>

          {activeSection === "dashboard" ? (
            <>
              {/* Overview KPI Cards */}
              <section aria-label="Overview metrics">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {DASHBOARD_KPIS.map((kpi) => (
                    <KpiCard
                      key={kpi.id}
                      label={kpi.label}
                      value={kpi.value}
                      delta={kpi.delta}
                      icon={kpi.icon}
                      accentClass={kpi.accentClass}
                      badgeClass={kpi.badgeClass}
                      progress={kpi.progress}
                    />
                  ))}
                </div>
              </section>

              {/* Recent Applications + DSA Progress */}
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
                <div className="xl:col-span-7">
                  <RecentApplicationsCard
                    onViewAll={() => setActiveSection("applications")}
                  />
                </div>
                <div className="xl:col-span-5">
                  <DsaProgressCard
                    onOpenTracker={() => setActiveSection("dsa")}
                  />
                </div>
              </div>

              {/* Upcoming Tasks / Recent Activity + Preserved Backend Health Check */}
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
                <div className="xl:col-span-7">
                  <UpcomingActivityCard />
                </div>
                <div className="xl:col-span-5">
                  <HealthStatusCard
                    title="Backend API Health Check"
                    status={status}
                    healthData={healthData}
                    errorMessage={errorMessage}
                    onRetryHealth={onRetryHealth}
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <DashboardSubSectionView
                section={activeSection}
                user={user}
                onLogout={handleLogout}
              />
              <HealthStatusCard
                title="Backend API Health Check"
                status={status}
                healthData={healthData}
                errorMessage={errorMessage}
                onRetryHealth={onRetryHealth}
              />
            </>
          )}
        </main>
      </div>
    </div>
  );
}
