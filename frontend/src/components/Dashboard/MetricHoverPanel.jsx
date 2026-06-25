import { getMetricPanelContent, chartProps } from "./metricPanelData.js";
import MetricLineChart from "./MetricLineChart.jsx";
import { cn } from "../../lib/utils.js";
import { motion, AnimatePresence } from "framer-motion";

export default function MetricHoverPanel({ id, metrics, history, titulo, turbo }) {
  const { filas, chart } = getMetricPanelContent(id, metrics, history, turbo);

  if (!metrics) return null;

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-foreground">{titulo}</p>
      {chart && <MetricLineChart {...chartProps(chart)} height={210} />}
      <dl className="space-y-1.5 border-t border-border pt-3">
        {filas.map(([clave, valor]) => (
          <div key={clave} className="flex justify-between gap-4 text-xs">
            <dt className="text-muted-foreground">{clave}</dt>
            <dd className="max-w-[10rem] truncate text-right font-medium text-foreground">
              {valor ?? "—"}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function MetricHoverPopover({ open, lado, children, className }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 4 }}
          transition={{ duration: 0.18 }}
          className={cn(
            "absolute z-50 w-[21rem] rounded-2xl border border-border bg-card/95 p-5 shadow-xl backdrop-blur-md sm:w-[23rem]",
            "bottom-full left-1/2 mb-2 -translate-x-1/2",
            lado === "izq" &&
              "sm:bottom-auto sm:left-auto sm:right-full sm:top-1/2 sm:mb-0 sm:mr-3 sm:-translate-y-1/2 sm:translate-x-0",
            lado === "der" &&
              "sm:bottom-auto sm:left-full sm:top-1/2 sm:mb-0 sm:ml-3 sm:-translate-y-1/2 sm:translate-x-0",
            className,
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
