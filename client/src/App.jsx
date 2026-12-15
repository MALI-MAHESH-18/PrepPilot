import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import ProtectedRoute from "./components/auth/ProtectedRoute.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import { fetchHealthStatus } from "./services/healthService.js";

/**
 * Scrolls to the top of the window when changing routes without a hash.
 */
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [status, setStatus] = useState("checking");
  const [healthData, setHealthData] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  async function checkBackend() {
    setStatus("checking");
    setErrorMessage("");

    try {
      const data = await fetchHealthStatus();
      setHealthData(data);
      setStatus("online");
    } catch (error) {
      setHealthData(null);
      setStatus("offline");
      setErrorMessage(error.message);
    }
  }

  useEffect(() => {
    checkBackend();
  }, []);

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <LandingPage
              status={status}
              healthData={healthData}
              errorMessage={errorMessage}
              onRetryHealth={checkBackend}
            />
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage
                status={status}
                healthData={healthData}
                errorMessage={errorMessage}
                onRetryHealth={checkBackend}
              />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
