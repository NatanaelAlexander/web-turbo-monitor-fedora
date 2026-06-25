import { useEffect, useRef, useState } from "react";

export const BEAM_GLOW_CONFIG = {
  duration: 4.5,
  beams: [
    { delay: 0, reverse: false },
    { delay: 0.4, reverse: false },
    { delay: 0.8, reverse: false },
    { delay: 0.2, reverse: true },
    { delay: 0.6, reverse: true },
    { delay: 1.0, reverse: true },
  ],
};

const BASE_GLOW = 0.18;
const PULSE_WIDTH = 0.2;
const SUAVIZADO = 0.045;

function campanaSuave(progreso) {
  return 0.5 * (1 - Math.cos(Math.PI * progreso));
}

function pulsoBeam(tiempo, delay, duration, reverse) {
  const fase = (((tiempo - delay) % duration) + duration) % duration / duration;
  const pico = reverse ? 0 : 1;
  let distancia = Math.abs(fase - pico);
  if (distancia > 0.5) distancia = 1 - distancia;
  if (distancia > PULSE_WIDTH) return 0;

  const progreso = 1 - distancia / PULSE_WIDTH;
  return campanaSuave(progreso);
}

export function useBeamGlow(config = BEAM_GLOW_CONFIG) {
  const [glow, setGlow] = useState(BASE_GLOW);
  const suavizadoRef = useRef(BASE_GLOW);

  useEffect(() => {
    let frame = 0;

    const actualizar = () => {
      const t = performance.now() / 1000;
      let objetivo = BASE_GLOW;

      for (const beam of config.beams) {
        objetivo += pulsoBeam(t, beam.delay, config.duration, beam.reverse) * 0.48;
      }

      objetivo = Math.min(1, objetivo);
      suavizadoRef.current +=
        (objetivo - suavizadoRef.current) * SUAVIZADO;
      setGlow(suavizadoRef.current);

      frame = requestAnimationFrame(actualizar);
    };

    frame = requestAnimationFrame(actualizar);
    return () => cancelAnimationFrame(frame);
  }, [config]);

  return glow;
}
