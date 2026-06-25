import { stripAnsi } from "./ansi.jsx";

const COLORES = {
  prompt: "#5fff5f",
  separador: "#6b7280",
  etiqueta: "#5f87ff",
  dosPuntos: "#a3a3a3",
  valor: "#f5f5f5",
  texto: "#e4e4e4",
  error: "#9ca3af",
};

function esLineaPaleta(linea) {
  const fondos = linea.match(/\x1b\[(?:4[0-7]|10[0-7])m/g);
  if (fondos && fondos.length >= 4) return true;

  const limpia = stripAnsi(linea).trim();
  if (!limpia) return false;
  return /^(?:\[\d+m\s*)+$/.test(limpia);
}

export function limpiarSalidaFastfetch(texto) {
  if (!texto) return "";

  return texto
    .split("\n")
    .filter((linea) => !esLineaPaleta(linea))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trimEnd();
}

function colorearLinea(linea, indice) {
  const limpia = stripAnsi(linea);

  if (!limpia.trim()) {
    return { tipo: "vacio" };
  }
  if (indice === 0) {
    return { tipo: "prompt", texto: limpia };
  }
  if (/^-+$/.test(limpia.trim())) {
    return { tipo: "separador", texto: limpia };
  }

  const coincidencia = limpia.match(/^([^:]+):(.*)$/);
  if (coincidencia) {
    return {
      tipo: "par",
      etiqueta: coincidencia[1],
      valor: coincidencia[2],
    };
  }

  return { tipo: "texto", texto: limpia };
}

export function FastfetchText({ salida, ok }) {
  const lineas = limpiarSalidaFastfetch(salida).split("\n");

  if (!ok) {
    return (
      <pre className="whitespace-pre-wrap font-mono text-[12px] leading-relaxed text-[#9ca3af] sm:text-[13px]">
        {stripAnsi(salida) || "Sin salida"}
      </pre>
    );
  }

  return (
    <pre className="whitespace-pre-wrap font-mono text-[12px] leading-relaxed sm:text-[13px]">
      <code className="grid gap-y-1">
        {lineas.map((linea, indice) => {
          const parte = colorearLinea(linea, indice);

          if (parte.tipo === "vacio") {
            return <span key={indice} className="block h-2" />;
          }
          if (parte.tipo === "prompt") {
            return (
              <span key={indice} className="block" style={{ color: COLORES.prompt }}>
                {parte.texto}
              </span>
            );
          }
          if (parte.tipo === "separador") {
            return (
              <span key={indice} className="block" style={{ color: COLORES.separador }}>
                {parte.texto}
              </span>
            );
          }
          if (parte.tipo === "par") {
            return (
              <span key={indice} className="block">
                <span style={{ color: COLORES.etiqueta }}>{parte.etiqueta}</span>
                <span style={{ color: COLORES.dosPuntos }}>:</span>
                <span style={{ color: COLORES.valor }}>{parte.valor}</span>
              </span>
            );
          }
          return (
            <span key={indice} className="block" style={{ color: COLORES.texto }}>
              {parte.texto}
            </span>
          );
        })}
      </code>
    </pre>
  );
}
