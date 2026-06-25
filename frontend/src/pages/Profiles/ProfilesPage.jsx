import { useCallback, useEffect, useState } from "react";
import { api } from "../../services/api.js";
import ModeCard from "../../components/Profiles/ModeCard.jsx";
import BlurFade from "../../components/ui/BlurFade.jsx";
import StatusBanner from "../../components/ui/StatusBanner.jsx";

export default function ProfilesPage() {
  const [energy, setEnergy] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    try {
      setEnergy(await api.getEnergy());
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function applyMode(fn) {
    setBusy(true);
    setMessage("Aplicando modo…");
    try {
      const result = await fn();
      setMessage(result.message);
      await refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <BlurFade>
        <header className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Perfiles de rendimiento
          </h2>
          <p className="text-sm text-muted-foreground">
            Ajusta Turbo Boost y el perfil tuned compatible.
          </p>
        </header>
      </BlurFade>

      {energy && (
        <BlurFade delay={0.05}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-border/80 bg-card/60 px-5 py-3.5 text-sm text-muted-foreground backdrop-blur-sm">
            <span>
              Gestor: <span className="font-medium text-foreground">{energy.gestor}</span>
            </span>
            <span className="hidden text-border sm:inline">|</span>
            <span>
              Perfil: <span className="font-medium text-foreground">{energy.perfil_activo}</span>
            </span>
            {!energy.tuned_activo && (
              <>
                <span className="hidden text-border sm:inline">|</span>
                <span className="text-amber-500/90">tuned no disponible</span>
              </>
            )}
          </div>
        </BlurFade>
      )}

      {error && <StatusBanner tipo="error">{error}</StatusBanner>}
      {message && (
        <StatusBanner tipo={message.includes("Aviso") ? "info" : "success"}>
          {message}
        </StatusBanner>
      )}

      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        <BlurFade delay={0.1}>
          <ModeCard
            titulo="Modo frío"
            descripcion="Desactiva Turbo Boost e intenta aplicar el perfil tuned balanced."
            etiqueta="Aplicar modo frío"
            variante="frio"
            busy={busy}
            accion={() => applyMode(api.applyColdMode)}
          />
        </BlurFade>
        <BlurFade delay={0.15}>
          <ModeCard
            titulo="Modo rendimiento"
            descripcion="Activa Turbo Boost y usa throughput-performance o accelerator-performance."
            etiqueta="Aplicar modo rendimiento"
            variante="rendimiento"
            busy={busy}
            accion={() => applyMode(api.applyPerformanceMode)}
          />
        </BlurFade>
      </div>
    </div>
  );
}
