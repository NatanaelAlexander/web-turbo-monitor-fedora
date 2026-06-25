const COLORES = {
  cpu: "#38bdf8",
  ram: "#a78bfa",
  gpu: "#34d399",
  red: "#fb923c",
  red2: "#60a5fa",
  energia: "#fbbf24",
  turbo: "#f472b6",
};

function techoRed(history) {
  const valores = [...history.redEnvio, ...history.redRecepcion].filter(
    (v) => v != null && v >= 0,
  );
  if (!valores.length) return 64;

  const pico = Math.max(...valores, 1);
  const conMargen = pico * 1.4;
  const escalones = [16, 32, 64, 128, 256, 512, 1024, 2048, 4096, 8192];
  return escalones.find((n) => n >= conMargen) ?? Math.ceil(conMargen / 512) * 512;
}

export function getMetricPanelContent(id, metrics, history, turbo) {
  if (!metrics) return { filas: [], chart: null };

  const filas = [];
  let chart = null;

  switch (id) {
    case "cpu":
      chart = {
        yMax: 100,
        yFormat: "percent",
        series: [{ label: "Uso %", data: history.cpu, color: COLORES.cpu, fill: COLORES.cpu }],
      };
      filas.push(
        ["Uso", metrics.cpu_uso],
        ["Frecuencia", metrics.cpu_frecuencia],
        ["Temperatura", metrics.temperatura],
      );
      break;
    case "ram":
      chart = {
        yMax: 100,
        yFormat: "percent",
        series: [{ label: "Uso %", data: history.ram, color: COLORES.ram, fill: COLORES.ram }],
      };
      filas.push(
        ["Usada", metrics.ram.texto],
        ["Total", metrics.ram.total ? `${metrics.ram.total.toFixed(1)} GiB` : "—"],
        ["Disponible", metrics.ram.disponible ? `${metrics.ram.disponible.toFixed(1)} GiB` : "—"],
      );
      break;
    case "gpu":
      chart = history.gpuTemp.length
        ? {
            yAxes: {
              y: { max: 100, format: "percent" },
              y1: { max: 100, format: "celsius", display: false },
            },
            series: [
              { label: "Uso %", data: history.gpu, color: COLORES.gpu, fill: COLORES.gpu, yAxisID: "y" },
              { label: "Temp °C", data: history.gpuTemp, color: "#fbbf24", yAxisID: "y1" },
            ],
          }
        : {
            yMax: 100,
            yFormat: "percent",
            series: [{ label: "Uso %", data: history.gpu, color: COLORES.gpu, fill: COLORES.gpu }],
          };
      filas.push(
        ["Modelo", metrics.gpu.nombre],
        ["Uso", metrics.gpu.uso],
        ["VRAM", metrics.gpu.vram],
        ["Temperatura", metrics.gpu.temperatura],
      );
      break;
    case "red":
      chart = {
        yMax: techoRed(history),
        yFormat: "kib",
        series: [
          { label: "Envío KiB/s", data: history.redEnvio, color: COLORES.red, fill: COLORES.red },
          {
            label: "Recepción KiB/s",
            data: history.redRecepcion,
            color: COLORES.red2,
            fill: COLORES.red2,
          },
        ],
      };
      filas.push(["Envío", metrics.red.envio_texto], ["Recepción", metrics.red.recepcion_texto]);
      break;
    case "energia": {
      const tieneBateria = history.energiaBateria.length > 0;
      chart = {
        yMax: 100,
        yFormat: "percent",
        series: tieneBateria
          ? [
              {
                label: "Batería %",
                data: history.energiaBateria,
                color: COLORES.energia,
                fill: COLORES.energia,
              },
              {
                label: "Nivel perfil",
                data: history.energiaPerfil,
                color: "#a78bfa",
                tension: 0,
              },
            ]
          : [
              {
                label: "Nivel perfil",
                data: history.energiaPerfil,
                color: COLORES.energia,
                fill: COLORES.energia,
                tension: 0,
              },
            ],
      };
      filas.push(
        ["Gestor", metrics.gestor_energia],
        ["Perfil", metrics.perfil_activo],
        ["Alimentación", metrics.alimentacion],
      );
      break;
    }
    case "turbo": {
      const turboTexto =
        turbo?.activo === true ? "ON" : turbo?.activo === false ? "OFF" : "—";
      chart = {
        yMax: 100,
        yFormat: "percent",
        series: [
          {
            label: "Turbo Boost",
            data: history.turbo,
            color: COLORES.turbo,
            fill: COLORES.turbo,
            tension: 0,
          },
        ],
      };
      filas.push(
        ["Estado", metrics.turbo_mensaje ?? turboTexto],
        ["Turbo activo", metrics.turbo_activo == null ? turboTexto : metrics.turbo_activo ? "Sí" : "No"],
      );
      break;
    }
    default:
      break;
  }

  return { filas, chart };
}

export function chartProps(chart) {
  if (!chart) return null;
  return {
    series: chart.series,
    yMax: chart.yMax,
    yMin: chart.yMin,
    yFormat: chart.yFormat,
    yAxes: chart.yAxes,
  };
}

export const METRIC_IDS = [
  { id: "cpu", titulo: "CPU" },
  { id: "ram", titulo: "RAM" },
  { id: "gpu", titulo: "GPU" },
  { id: "red", titulo: "Red" },
  { id: "energia", titulo: "Energía" },
  { id: "turbo", titulo: "Turbo" },
];
