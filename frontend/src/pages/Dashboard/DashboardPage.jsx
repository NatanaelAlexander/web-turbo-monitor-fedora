import { useCallback, useEffect, useState } from "react";
import { api } from "../../services/api.js";
import SystemHeader from "../../components/Dashboard/SystemHeader.jsx";
import SystemHub from "../../components/Dashboard/SystemHub.jsx";
import BlurFade from "../../components/ui/BlurFade.jsx";
import StatusBanner from "../../components/ui/StatusBanner.jsx";
import { useMetricsHistory } from "../../hooks/useMetricsHistory.js";

const INTERVALO_MS = 2000;

export default function DashboardPage() {
  const [system, setSystem] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [turbo, setTurbo] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState("");
  const history = useMetricsHistory(metrics);

  const refresh = useCallback(async () => {
    try {
      const [systemData, metricsData, turboData] = await Promise.all([
        api.getSystem(),
        api.getMetrics(),
        api.getTurbo(),
      ]);
      setSystem(systemData);
      setMetrics(metricsData);
      setTurbo(turboData);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, INTERVALO_MS);
    return () => clearInterval(timer);
  }, [refresh]);

  async function handleToggle(activo) {
    setBusy(true);
    setStatus("Esperando autorización de PolicyKit…");
    try {
      const result = await api.setTurbo(activo);
      setStatus(result.message);
      await refresh();
    } catch (err) {
      setError(err.message);
      setStatus("");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      {error && <StatusBanner tipo="error">{error}</StatusBanner>}
      {status && <StatusBanner tipo="info">{status}</StatusBanner>}

      <SystemHeader
        system={system}
        turbo={turbo}
        onToggleTurbo={handleToggle}
        turboBusy={busy}
      />

      <BlurFade delay={0.06}>
        <div className="overflow-visible rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6">
          <SystemHub
            metrics={metrics}
            turbo={turbo}
            hostname={system?.equipo}
            history={history}
          />
        </div>
      </BlurFade>
    </div>
  );
}
