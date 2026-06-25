import MetricCard from "./MetricCard.jsx";

export default function MetricsGrid({ metrics }) {
  if (!metrics) {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-40 animate-pulse rounded-2xl border border-border bg-muted/50"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <MetricCard
        titulo="CPU"
        delay={0.05}
        animar={["Uso"]}
        valores={{
          Uso: metrics.cpu_uso,
          Frecuencia: metrics.cpu_frecuencia,
          Temperatura: metrics.temperatura,
        }}
      />
      <MetricCard
        titulo="RAM"
        delay={0.1}
        animar={["Porcentaje"]}
        valores={{
          Uso: metrics.ram.texto,
          Disponible: metrics.ram.disponible
            ? `${metrics.ram.disponible.toFixed(1)} GiB`
            : "—",
          Porcentaje: metrics.ram.porcentaje
            ? `${metrics.ram.porcentaje.toFixed(1)} %`
            : "—",
        }}
      />
      <MetricCard
        titulo="GPU"
        delay={0.15}
        animar={["Uso"]}
        valores={{
          Modelo: metrics.gpu.nombre,
          Uso: metrics.gpu.uso,
          VRAM: metrics.gpu.vram,
          Temperatura: metrics.gpu.temperatura,
        }}
      />
      <MetricCard
        titulo="Red"
        delay={0.2}
        valores={{
          Envío: metrics.red.envio_texto,
          Recepción: metrics.red.recepcion_texto,
        }}
      />
      <MetricCard
        titulo="Energía"
        delay={0.25}
        valores={{
          Gestor: metrics.gestor_energia,
          Perfil: metrics.perfil_activo,
          Alimentación: metrics.alimentacion,
        }}
      />
    </div>
  );
}
