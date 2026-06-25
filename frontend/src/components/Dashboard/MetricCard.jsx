import { Cpu, HardDrive, Monitor, Network, Zap } from "lucide-react";
import BlurFade from "../ui/BlurFade.jsx";
import MagicCard from "../ui/MagicCard.jsx";
import NumberTicker from "../ui/NumberTicker.jsx";

const iconos = {
  CPU: Cpu,
  RAM: HardDrive,
  GPU: Monitor,
  Red: Network,
  Energía: Zap,
};

export default function MetricCard({ titulo, valores, delay = 0, animar = [] }) {
  const Icon = iconos[titulo] ?? Cpu;

  return (
    <BlurFade delay={delay}>
      <MagicCard gradient className="h-full">
        <div className="mb-4 flex items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-4" />
          </div>
          <h3 className="text-sm font-medium text-foreground">{titulo}</h3>
        </div>
        <dl className="space-y-3">
          {Object.entries(valores).map(([clave, valor]) => (
            <div key={clave} className="flex items-baseline justify-between gap-3">
              <dt className="text-xs text-muted-foreground">{clave}</dt>
              <dd className="text-right text-sm font-medium text-foreground">
                {animar.includes(clave) ? (
                  <NumberTicker value={valor} />
                ) : (
                  valor ?? "—"
                )}
              </dd>
            </div>
          ))}
        </dl>
      </MagicCard>
    </BlurFade>
  );
}
