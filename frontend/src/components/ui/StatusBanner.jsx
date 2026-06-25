import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { cn } from "../../lib/utils.js";

const estilos = {
  error: {
    wrap: "border-destructive/30 bg-destructive/10 text-destructive",
    icon: AlertCircle,
  },
  info: {
    wrap: "border-primary/30 bg-primary/10 text-primary",
    icon: Info,
  },
  success: {
    wrap: "border-success/30 bg-success/10 text-success",
    icon: CheckCircle2,
  },
};

export default function StatusBanner({ tipo = "info", children }) {
  const cfg = estilos[tipo] ?? estilos.info;
  const Icon = cfg.icon;

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border px-4 py-3 text-sm backdrop-blur-sm",
        cfg.wrap,
      )}
    >
      <Icon className="mt-0.5 size-4 shrink-0" />
      <p className="leading-relaxed">{children}</p>
    </div>
  );
}
