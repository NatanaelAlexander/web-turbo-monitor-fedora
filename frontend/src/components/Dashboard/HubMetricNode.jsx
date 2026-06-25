import { useState } from "react";
import { Cpu, Gauge, HardDrive, Monitor, Network, Zap } from "lucide-react";
import HubNode from "./HubNode.jsx";
import NumberTicker from "../ui/NumberTicker.jsx";
import MetricHoverPanel, { MetricHoverPopover } from "./MetricHoverPanel.jsx";
import { cn } from "../../lib/utils.js";

const iconos = {
  cpu: Cpu,
  ram: HardDrive,
  gpu: Monitor,
  red: Network,
  energia: Zap,
  turbo: Gauge,
};

export default function HubMetricNode({
  innerRef,
  id,
  titulo,
  valor,
  detalle,
  animar = false,
  lado = "izq",
  metrics,
  history,
  turbo,
}) {
  const [hover, setHover] = useState(false);
  const Icon = iconos[id] ?? Cpu;

  return (
    <div
      ref={innerRef}
      className="relative w-[13.5rem] sm:w-[14rem]"
      tabIndex={0}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
    >
      <HubNode
        className={cn(
          "cursor-default transition-all duration-200",
          hover && "border-primary/40 shadow-md ring-1 ring-primary/20",
        )}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="size-4" />
          </div>
          <p className="truncate text-sm font-medium text-foreground">{titulo}</p>
        </div>

        <div className="flex min-w-0 flex-col gap-3.5">
          <p className="truncate text-xl font-semibold leading-none tracking-tight text-foreground">
            {animar ? <NumberTicker value={valor} /> : valor ?? "—"}
          </p>
          <p
            className="truncate text-xs leading-none text-muted-foreground"
            title={detalle}
          >
            {detalle || "\u00A0"}
          </p>
        </div>
      </HubNode>

      <MetricHoverPopover open={hover} lado={lado}>
        <MetricHoverPanel
          id={id}
          metrics={metrics}
          history={history}
          titulo={titulo}
          turbo={turbo}
        />
      </MetricHoverPopover>
    </div>
  );
}
