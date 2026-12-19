const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    let payload = {};
    try {
      payload = await response.json();
    } catch {
      payload = {};
    }

    const error = new Error(payload.message || "The request failed.");
    if (Array.isArray(payload.errors)) error.errors = payload.errors;
    throw error;
  }

  if (response.status === 204) return null;
  return response.json();
}

export function getBugs(filters = {}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }
  const query = params.toString();
  return request(`/bugs${query ? `?${query}` : ""}`);
}

export function getBug(id) {
  return request(`/bugs/${encodeURIComponent(id)}`);
}

export function createBug(bug) {
  return request("/bugs", { method: "POST", body: JSON.stringify(bug) });
}

export function updateBug(id, bug) {
  return request(`/bugs/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(bug),
  });
}

export function deleteBug(id) {
  return request(`/bugs/${encodeURIComponent(id)}`, { method: "DELETE" });
}

export function getBugStats() {
  return request("/bugs/stats");
}
