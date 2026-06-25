import { useRef } from "react";
import AnimatedBeam from "../ui/AnimatedBeam.jsx";
import CenterPcNode from "./CenterPcNode.jsx";
import HubMetricNode from "./HubMetricNode.jsx";

export default function SystemHubSignal({ metrics, turbo, hostname, history }) {
  const containerRef = useRef(null);
  const centerRef = useRef(null);
  const cpuRef = useRef(null);
  const ramRef = useRef(null);
  const gpuRef = useRef(null);
  const redRef = useRef(null);
  const energiaRef = useRef(null);
  const turboRef = useRef(null);

  if (!metrics) {
    return (
      <div className="flex h-[28rem] items-center justify-center">
        <p className="text-sm text-muted-foreground">Conectando con tu PC…</p>
      </div>
    );
  }

  const turboTexto =
    turbo?.activo === true ? "ON" : turbo?.activo === false ? "OFF" : "—";

  const nodosIzq = [
    {
      ref: cpuRef,
      id: "cpu",
      titulo: "CPU",
      valor: metrics.cpu_uso,
      detalle: metrics.cpu_frecuencia,
      animar: true,
      delay: 0,
    },
    {
      ref: ramRef,
      id: "ram",
      titulo: "RAM",
      valor: metrics.ram.porcentaje ? `${metrics.ram.porcentaje.toFixed(1)} %` : metrics.ram.texto,
      detalle: metrics.ram.texto,
      animar: true,
      delay: 0.4,
    },
    {
      ref: gpuRef,
      id: "gpu",
      titulo: "GPU",
      valor: metrics.gpu.uso,
      detalle: metrics.gpu.nombre,
      animar: true,
      delay: 0.8,
    },
  ];

  const nodosDer = [
    {
      ref: redRef,
      id: "red",
      titulo: "Red",
      valor: metrics.red.envio_texto,
      detalle: `↓ ${metrics.red.recepcion_texto}`,
      delay: 0.2,
      reverse: true,
    },
    {
      ref: energiaRef,
      id: "energia",
      titulo: "Energía",
      valor: metrics.perfil_activo,
      detalle: metrics.alimentacion,
      delay: 0.6,
      reverse: true,
    },
    {
      ref: turboRef,
      id: "turbo",
      titulo: "Turbo",
      valor: turboTexto,
      detalle: metrics.turbo_mensaje,
      delay: 1,
      reverse: true,
    },
  ];

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-[30rem] w-full flex-col items-stretch justify-center gap-10 overflow-visible py-2 sm:min-h-[36rem] sm:flex-row sm:items-center sm:justify-between sm:gap-14 sm:py-4"
    >
      <div className="relative z-10 flex w-[13.5rem] flex-col items-stretch gap-6 sm:w-[14rem] sm:items-end">
        {nodosIzq.map((nodo) => (
          <HubMetricNode
            key={nodo.id}
            innerRef={nodo.ref}
            id={nodo.id}
            titulo={nodo.titulo}
            valor={nodo.valor}
            detalle={nodo.detalle}
            animar={nodo.animar}
            lado="izq"
            metrics={metrics}
            history={history}
            turbo={turbo}
          />
        ))}
      </div>

      <CenterPcNode innerRef={centerRef} hostname={hostname} />

      <div className="relative z-10 flex w-[13.5rem] flex-col items-stretch gap-6 sm:w-[14rem] sm:items-start">
        {nodosDer.map((nodo) => (
          <HubMetricNode
            key={nodo.id}
            innerRef={nodo.ref}
            id={nodo.id}
            titulo={nodo.titulo}
            valor={nodo.valor}
            detalle={nodo.detalle}
            lado="der"
            metrics={metrics}
            history={history}
            turbo={turbo}
          />
        ))}
      </div>

      {nodosIzq.map((nodo) => (
        <AnimatedBeam
          key={`beam-l-${nodo.id}`}
          className="hidden sm:block"
          containerRef={containerRef}
          fromRef={nodo.ref}
          toRef={centerRef}
          fromSide="right"
          toSide="left"
          delay={nodo.delay}
          duration={4.5}
          breathe
        />
      ))}

      {nodosDer.map((nodo) => (
        <AnimatedBeam
          key={`beam-r-${nodo.id}`}
          className="hidden sm:block"
          containerRef={containerRef}
          fromRef={nodo.ref}
          toRef={centerRef}
          fromSide="left"
          toSide="right"
          delay={nodo.delay}
          duration={4.5}
          reverse
          breathe
        />
      ))}
    </div>
  );
}
