import { motion } from "framer-motion";
import { Loader2, Power, PowerOff, Zap } from "lucide-react";
import { cn } from "../../lib/utils.js";

export default function TurboSwitchControl({
  activo,
  puedeCambiar,
  mensaje,
  onToggle,
  busy,
}) {
  const encendido = activo === true;
  const apagado = activo === false;

  return (
    <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:min-w-[11rem] sm:items-end">
      <div className="flex items-center gap-2 text-primary">
        <Zap className="size-4" />
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Turbo Boost
        </p>
      </div>

      <p
        className={cn(
          "text-center text-lg font-semibold tracking-tight sm:text-right",
          encendido && "text-success",
          apagado && "text-destructive",
          activo === null && "text-muted-foreground",
        )}
      >
        {mensaje ?? "Comprobando…"}
      </p>

      <button
        type="button"
        disabled={!puedeCambiar || busy || activo === null}
        onClick={() => onToggle(!encendido)}
        aria-label="Alternar Turbo Boost"
        className={cn(
          "relative h-12 w-20 rounded-full border border-border p-1 transition-all duration-300",
          "disabled:cursor-not-allowed disabled:opacity-45",
          encendido && "bg-success/20",
          apagado && "bg-destructive/15",
          activo === null && "bg-muted",
        )}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 32 }}
          className={cn(
            "flex size-10 items-center justify-center rounded-full bg-card shadow-md",
            encendido ? "ml-auto" : "ml-0",
          )}
        >
          {busy ? (
            <Loader2 className="size-4 animate-spin text-muted-foreground" />
          ) : encendido ? (
            <Power className="size-4 text-success" />
          ) : (
            <PowerOff className="size-4 text-destructive" />
          )}
        </motion.span>
      </button>

      {!puedeCambiar && (
        <p className="max-w-[14rem] text-center text-[11px] leading-snug text-muted-foreground sm:text-right">
          pkexec no disponible
        </p>
      )}
    </div>
  );
}
