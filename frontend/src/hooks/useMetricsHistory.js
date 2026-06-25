import { useEffect, useRef, useState } from "react";

const MAX_MUESTRAS = 60;

function parseNumero(texto) {
  if (texto == null) return null;
  const valor = parseFloat(String(texto).replace(/[^\d.-]/g, ""));
  return Number.isFinite(valor) ? valor : null;
}

function parseBateria(alimentacion) {
  const coincidencia = String(alimentacion ?? "").match(/Bater[ií]a\s+(\d+(?:\.\d+)?)\s*%/i);
  return coincidencia ? parseFloat(coincidencia[1]) : null;
}

function perfilANumero(perfil) {
  const mapa = {
    powersave: 20,
    "power-save": 20,
    balanced: 50,
    "balanced-battery": 45,
    latency: 60,
    throughput: 85,
    "throughput-performance": 100,
    performance: 100,
  };
  return mapa[String(perfil).toLowerCase()] ?? 50;
}

function turboANumero(activo) {
  if (activo === true) return 100;
  if (activo === false) return 0;
  return null;
}

function pushMuestra(lista, valor) {
  if (valor == null) return lista;
  return [...lista, valor].slice(-MAX_MUESTRAS);
}

const historialVacio = {
  cpu: [],
  ram: [],
  gpu: [],
  gpuTemp: [],
  redEnvio: [],
  redRecepcion: [],
  turbo: [],
  energiaBateria: [],
  energiaPerfil: [],
};

export function useMetricsHistory(metrics) {
  const [history, setHistory] = useState(historialVacio);
  const ultimaRef = useRef(null);

  useEffect(() => {
    if (!metrics) return;

    const marca = JSON.stringify({
      cpu: metrics.cpu_uso,
      ram: metrics.ram.porcentaje,
      gpu: metrics.gpu.uso_valor,
      red: [metrics.red.envio_kib, metrics.red.recepcion_kib],
      turbo: metrics.turbo_activo,
      energia: [metrics.perfil_activo, metrics.alimentacion],
    });

    if (ultimaRef.current === marca) return;
    ultimaRef.current = marca;

    setHistory((prev) => ({
      cpu: pushMuestra(prev.cpu, parseNumero(metrics.cpu_uso)),
      ram: pushMuestra(prev.ram, metrics.ram.porcentaje),
      gpu: pushMuestra(prev.gpu, metrics.gpu.uso_valor),
      gpuTemp: pushMuestra(prev.gpuTemp, metrics.gpu.temperatura_valor),
      redEnvio: pushMuestra(prev.redEnvio, metrics.red.envio_kib),
      redRecepcion: pushMuestra(prev.redRecepcion, metrics.red.recepcion_kib),
      turbo: pushMuestra(prev.turbo, turboANumero(metrics.turbo_activo)),
      energiaBateria: pushMuestra(prev.energiaBateria, parseBateria(metrics.alimentacion)),
      energiaPerfil: pushMuestra(prev.energiaPerfil, perfilANumero(metrics.perfil_activo)),
    }));
  }, [metrics]);

  return history;
}
