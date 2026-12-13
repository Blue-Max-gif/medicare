export const TOKEN_KEY = "medicareToken";

// All requests to the backend go through here.
export async function api(path, { method = "GET", body } = {}) {
  const token = localStorage.getItem(TOKEN_KEY);
  let response;

  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: {
        ...(body && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` })
      },
      body: body && JSON.stringify(body)
    });
  } catch {
    throw new Error("Cannot connect to the MediCare server. Check that the backend is running.");
  }

  if (response.status === 204) return null;
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    if (response.status === 401 && path !== "/auth/login") {
      window.dispatchEvent(new Event("medicare:signed-out"));
    }
    const error = new Error(data?.message || "The server could not be reached. Is the backend running?");
    error.status = response.status;
    throw error;
  }

  return data;
}
