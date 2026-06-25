import { Cpu, Gauge, HardDrive, Monitor, Network, Zap } from "lucide-react";
import BlurFade from "../ui/BlurFade.jsx";
import MagicCard from "../ui/MagicCard.jsx";
import MetricLineChart from "./MetricLineChart.jsx";
import { getMetricPanelContent, chartProps } from "./metricPanelData.js";

const iconos = {
  cpu: Cpu,
  ram: HardDrive,
  gpu: Monitor,
  red: Network,
  energia: Zap,
  turbo: Gauge,
};

export default function MetricChartCard({ id, titulo, metrics, history, turbo, delay = 0 }) {
  const Icon = iconos[id] ?? Cpu;
  const { filas, chart } = getMetricPanelContent(id, metrics, history, turbo);

  return (
    <BlurFade delay={delay}>
      <MagicCard gradient className="flex h-full flex-col">
        <div className="mb-3 flex items-center gap-2">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-4" />
          </div>
          <h3 className="text-sm font-semibold text-foreground">{titulo}</h3>
        </div>

        {chart ? (
          <MetricLineChart {...chartProps(chart)} height={150} />
        ) : (
          <div className="flex h-[150px] items-center justify-center rounded-xl border border-dashed border-border bg-muted/20">
            <p className="text-xs text-muted-foreground">Sin histórico en tiempo real</p>
          </div>
        )}

        <dl className="mt-3 space-y-1.5 border-t border-border pt-3">
          {filas.map(([clave, valor]) => (
            <div key={clave} className="flex justify-between gap-3 text-xs">
              <dt className="text-muted-foreground">{clave}</dt>
              <dd className="max-w-[55%] truncate text-right font-medium text-foreground">
                {valor ?? "—"}
              </dd>
            </div>
          ))}
        </dl>
      </MagicCard>
    </BlurFade>
  );
}
