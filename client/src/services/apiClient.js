export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

/**
 * Shared fetch wrapper configured for JSON and HttpOnly cookie sessions.
 */
export async function apiRequest(path, options = {}) {
  const { headers: customHeaders, body, ...restOptions } = options;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: "include",
    headers: {
      ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
      ...customHeaders,
    },
    body,
    ...restOptions,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(
      data.message || `Request failed with status ${response.status}`
    );
    error.status = response.status;
    error.fieldErrors = data.errors || {};
    throw error;
  }

  return data;
}
