const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(detail || `Error ${response.status}`);
  }
  return response.json();
}

export const api = {
  getSystem: () => request("/api/system"),
  getMetrics: () => request("/api/metrics"),
  getTurbo: () => request("/api/turbo"),
  setTurbo: (activo) =>
    request("/api/turbo", { method: "POST", body: JSON.stringify({ activo }) }),
  getEnergy: () => request("/api/energy"),
  setProfile: (perfil) =>
    request("/api/energy/profile", {
      method: "POST",
      body: JSON.stringify({ perfil }),
    }),
  applyColdMode: () => request("/api/modes/cold", { method: "POST" }),
  applyPerformanceMode: () =>
    request("/api/modes/performance", { method: "POST" }),
  getFastfetch: () => request("/api/fastfetch"),
  getDependencies: () => request("/api/dependencies"),
};
