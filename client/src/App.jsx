import { useEffect, useState } from "react";
import LandingPage from "./pages/LandingPage.jsx";
import { fetchHealthStatus } from "./services/healthService.js";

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
    <LandingPage
      status={status}
      healthData={healthData}
      errorMessage={errorMessage}
      onRetryHealth={checkBackend}
    />
  );
}
