import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HubViewToggle from "./HubViewToggle.jsx";
import MetricsChartsGrid from "./MetricsChartsGrid.jsx";
import SystemHubSignal from "./SystemHubSignal.jsx";

export default function SystemHub({ metrics, turbo, hostname, history }) {
  const [vista, setVista] = useState("signal");

  return (
    <div className="relative">
      <div className="mb-6 flex justify-center">
        <HubViewToggle value={vista} onChange={setVista} />
      </div>

      <AnimatePresence mode="wait">
        {vista === "signal" ? (
          <motion.div
            key="signal"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <SystemHubSignal
              metrics={metrics}
              turbo={turbo}
              hostname={hostname}
              history={history}
            />
          </motion.div>
        ) : (
          <motion.div
            key="charts"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <MetricsChartsGrid metrics={metrics} history={history} turbo={turbo} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
