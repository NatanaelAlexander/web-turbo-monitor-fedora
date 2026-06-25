import { motion, useSpring, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";

export default function NumberTicker({ value, className = "" }) {
  const texto = String(value ?? "");
  const coincidencia = texto.match(/^([\d.]+)\s*(.*)$/);

  if (!coincidencia || texto === "—" || texto.includes("No disponible")) {
    return <span className={className}>{value ?? "—"}</span>;
  }

  const [, numero, sufijo] = coincidencia;
  const objetivo = parseFloat(numero);
  const spring = useSpring(objetivo, { stiffness: 140, damping: 22 });
  const [mostrado, setMostrado] = useState(objetivo.toFixed(texto.includes(".") ? 1 : 0));

  useMotionValueEvent(spring, "change", (v) => {
    setMostrado(v.toFixed(texto.includes(".") ? 1 : 0));
  });

  useEffect(() => {
    if (Number.isFinite(objetivo)) spring.set(objetivo);
  }, [objetivo, spring]);

  return (
    <span className={className}>
      {mostrado}
      {sufijo && <span className="text-muted-foreground"> {sufijo}</span>}
    </span>
  );
}
