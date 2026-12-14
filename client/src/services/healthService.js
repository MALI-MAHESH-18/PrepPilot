const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

/**
 * Fetches the backend health status from GET /api/health.
 * Throws an error if the request fails or returns a non-OK status.
 */
export async function fetchHealthStatus() {
  const response = await fetch(`${API_BASE_URL}/api/health`);

  if (!response.ok) {
    throw new Error(`Health check failed with status ${response.status}`);
  }

  return response.json();
}

