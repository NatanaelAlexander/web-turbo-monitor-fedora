import { Laptop } from "lucide-react";
import BlurFade from "../ui/BlurFade.jsx";
import MagicCard from "../ui/MagicCard.jsx";
import TurboSwitchControl from "./TurboSwitchControl.jsx";

export default function SystemHeader({
  system,
  turbo,
  onToggleTurbo,
  turboBusy,
}) {
  if (!system) {
    return (
      <div className="h-32 animate-pulse rounded-2xl border border-border bg-muted/50" />
    );
  }

  return (
    <BlurFade>
      <MagicCard gradient className="p-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-1 items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-border bg-muted">
              <Laptop className="size-6 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {system.nombre_app} · v{system.version_app}
              </p>
              <h2 className="mt-1 truncate text-2xl font-semibold tracking-tight text-foreground">
                {system.equipo}
              </h2>
              <p className="mt-1 truncate text-sm text-muted-foreground">{system.cpu}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                {system.sistema} · Kernel {system.kernel} ·{" "}
                {system.fabricante_cpu.toUpperCase()}
              </p>
            </div>
          </div>

          <div className="shrink-0 border-t border-border pt-5 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
            <TurboSwitchControl
              activo={turbo?.activo ?? null}
              puedeCambiar={turbo?.puede_cambiar ?? false}
              mensaje={turbo?.mensaje ?? "Comprobando…"}
              onToggle={onToggleTurbo}
              busy={turboBusy}
            />
          </div>
        </div>
      </MagicCard>
    </BlurFade>
  );
}
