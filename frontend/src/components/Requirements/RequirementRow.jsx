import { CheckCircle2, XCircle } from "lucide-react";
import MagicCard from "../ui/MagicCard.jsx";
import { cn } from "../../lib/utils.js";

export default function RequirementRow({ item }) {
  const Icon = item.instalado ? CheckCircle2 : XCircle;

  return (
    <MagicCard className="py-4">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-medium text-foreground">{item.nombre}</p>
          <p className="text-xs text-muted-foreground">{item.tipo}</p>
        </div>
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
            item.instalado
              ? "bg-success/10 text-success"
              : "bg-muted text-muted-foreground",
          )}
        >
          <Icon className="size-3.5" />
          {item.instalado ? "OK" : "Falta"}
        </span>
      </div>
    </MagicCard>
  );
}
