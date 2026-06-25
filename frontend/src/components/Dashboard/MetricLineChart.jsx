import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useMemo } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
);

function temaChart() {
  const oscuro = document.documentElement.classList.contains("dark");
  return {
    grid: oscuro ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)",
    text: oscuro ? "#a1a1aa" : "#64748b",
  };
}

function formatearTick(valor, formato) {
  if (formato === "percent") return `${valor}%`;
  if (formato === "celsius") return `${valor}°`;
  if (formato === "kib") return `${valor}`;
  return valor;
}

function escalaEje(id, config, text, grid) {
  const { max, min = 0, format = "number", display = true } = config;

  return {
    type: "linear",
    display: display && max != null,
    position: id === "y1" ? "right" : "left",
    beginAtZero: true,
    min,
    max,
    ticks: {
      display: display && max != null,
      color: text,
      maxTicksLimit: 5,
      font: { size: 9 },
      callback: (valor) => formatearTick(valor, format),
    },
    grid: {
      color: grid,
      drawOnChartArea: id === "y",
    },
  };
}

export default function MetricLineChart({
  series,
  height = 140,
  yMax,
  yMin = 0,
  yFormat = "number",
  yAxes,
}) {
  const { grid, text } = temaChart();

  const data = useMemo(
    () => ({
      labels: series[0]?.data.map((_, i) => i + 1) ?? [],
      datasets: series.map((s) => ({
        label: s.label,
        data: s.data,
        borderColor: s.color,
        backgroundColor: s.fill ?? `${s.color}22`,
        borderWidth: 2,
        pointRadius: 0,
        tension: s.tension ?? 0.35,
        fill: Boolean(s.fill),
        yAxisID: s.yAxisID ?? "y",
      })),
    }),
    [series],
  );

  const options = useMemo(() => {
    const escalas = yAxes
      ? Object.fromEntries(
          Object.entries(yAxes).map(([id, config]) => [
            id,
            escalaEje(id, config, text, grid),
          ]),
        )
      : {
          y: escalaEje("y", { max: yMax, min: yMin, format: yFormat }, text, grid),
        };

    return {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 300 },
      plugins: {
        legend: {
          display: series.length > 1,
          labels: { color: text, boxWidth: 10, font: { size: 10 } },
        },
        tooltip: {
          mode: "index",
          intersect: false,
          backgroundColor: "rgba(15,15,18,0.92)",
          titleFont: { size: 11 },
          bodyFont: { size: 11 },
        },
      },
      scales: {
        x: {
          display: false,
          grid: { display: false },
        },
        ...escalas,
      },
    };
  }, [series.length, grid, text, yMax, yMin, yFormat, yAxes]);

  if (!series.some((s) => s.data.length > 0)) {
    return (
      <p className="py-8 text-center text-xs text-muted-foreground">
        Recopilando muestras…
      </p>
    );
  }

  return (
    <div style={{ height }}>
      <Line data={data} options={options} />
    </div>
  );
}
