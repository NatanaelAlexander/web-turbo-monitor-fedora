import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { api } from "../../services/api.js";
import FastfetchOutput from "../../components/Fastfetch/FastfetchOutput.jsx";
import BlurFade from "../../components/ui/BlurFade.jsx";
import StatusBanner from "../../components/ui/StatusBanner.jsx";

export default function FastfetchPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getFastfetch()
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <BlurFade>
        <header className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">Fastfetch</h2>
          <p className="text-sm text-muted-foreground">
            Resumen del equipo desde fastfetch.
          </p>
        </header>
      </BlurFade>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" />
          Cargando…
        </div>
      )}
      {error && <StatusBanner tipo="error">{error}</StatusBanner>}
      {data && (
        <BlurFade delay={0.08}>
          <FastfetchOutput salida={data.salida} ok={data.ok} />
        </BlurFade>
      )}
    </div>
  );
}
