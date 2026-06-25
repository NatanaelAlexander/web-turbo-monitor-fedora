import MetricChartCard from "./MetricChartCard.jsx";
import { METRIC_IDS } from "./metricPanelData.js";

export default function MetricsChartsGrid({ metrics, history, turbo }) {
  if (!metrics) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {METRIC_IDS.map((_, i) => (
          <div
            key={i}
            className="h-72 animate-pulse rounded-2xl border border-border bg-muted/50"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {METRIC_IDS.map((metrica, index) => (
        <MetricChartCard
          key={metrica.id}
          id={metrica.id}
          titulo={metrica.titulo}
          metrics={metrics}
          history={history}
          turbo={turbo}
          delay={index * 0.04}
        />
      ))}
    </div>
  );
}
