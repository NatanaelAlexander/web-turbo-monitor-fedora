import { motion } from "framer-motion";
import { Activity, LineChart } from "lucide-react";
import { cn } from "../../lib/utils.js";

const OPCIONES = [
  { id: "signal", label: "Signal", icon: Activity },
  { id: "charts", label: "Charts", icon: LineChart },
];

export default function HubViewToggle({ value, onChange }) {
  return (
    <div
      className="inline-flex rounded-full border border-border bg-muted/50 p-1 shadow-sm"
      role="tablist"
      aria-label="Vista del panel"
    >
      {OPCIONES.map((opcion) => {
        const activo = value === opcion.id;
        const Icon = opcion.icon;

        return (
          <button
            key={opcion.id}
            type="button"
            role="tab"
            aria-selected={activo}
            onClick={() => onChange(opcion.id)}
            className={cn(
              "relative flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
              activo ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {activo && (
              <motion.span
                layoutId="hub-view-toggle"
                className="absolute inset-0 rounded-full border border-border bg-card shadow-sm"
                transition={{ type: "spring", stiffness: 500, damping: 34 }}
              />
            )}
            <Icon className="relative z-10 size-3.5" />
            <span className="relative z-10">{opcion.label}</span>
          </button>
        );
      })}
    </div>
  );
}
