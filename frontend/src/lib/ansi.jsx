import { Fragment } from "react";

const FG = {
  30: "#585858",
  31: "#ff5f5f",
  32: "#5fff5f",
  33: "#ffff5f",
  34: "#5f87ff",
  35: "#ff5fff",
  36: "#5fffff",
  37: "#ffffff",
  90: "#767676",
  91: "#ff8787",
  92: "#87ff87",
  93: "#ffff87",
  94: "#87afff",
  95: "#ff87ff",
  96: "#87ffff",
  97: "#ffffff",
};

const BG = {
  40: "#585858",
  41: "#ff5f5f",
  42: "#5fff5f",
  43: "#ffff5f",
  44: "#5f87ff",
  45: "#ff5fff",
  46: "#5fffff",
  47: "#ffffff",
  100: "#767676",
  101: "#ff8787",
  102: "#87ff87",
  103: "#ffff87",
  104: "#87afff",
  105: "#ff87ff",
  106: "#87ffff",
  107: "#ffffff",
};

function estiloDesdeCodigos(codigos) {
  const estilo = {};
  let bold = false;

  for (const raw of codigos) {
    const code = Number(raw);
    if (Number.isNaN(code)) continue;
    if (code === 0) {
      return {};
    }
    if (code === 1) bold = true;
    if (FG[code]) estilo.color = FG[code];
    if (BG[code]) estilo.backgroundColor = BG[code];
  }

  if (bold) estilo.fontWeight = 600;
  return estilo;
}

export function stripAnsi(texto) {
  if (!texto) return "";
  return texto.replace(/\x1b\[[0-9;]*m/g, "");
}

export function parseAnsi(texto) {
  if (!texto) return [];

  const regex = /\x1b\[([0-9;]*)m/g;
  const segmentos = [];
  let ultimo = 0;
  let estilo = {};
  let coincidencia;

  while ((coincidencia = regex.exec(texto)) !== null) {
    if (coincidencia.index > ultimo) {
      segmentos.push({
        texto: texto.slice(ultimo, coincidencia.index),
        estilo: { ...estilo },
      });
    }
    const codigos = coincidencia[1] ? coincidencia[1].split(";").filter(Boolean) : ["0"];
    estilo = estiloDesdeCodigos(codigos);
    ultimo = regex.lastIndex;
  }

  if (ultimo < texto.length) {
    segmentos.push({ texto: texto.slice(ultimo), estilo: { ...estilo } });
  }

  return segmentos;
}

export function AnsiText({ text, className, defaultColor = "#e4e4e4" }) {
  const segmentos = parseAnsi(text);

  if (!segmentos.length) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {segmentos.map((seg, i) => (
        <Fragment key={i}>
          <span style={{ color: defaultColor, ...seg.estilo }}>{seg.texto}</span>
        </Fragment>
      ))}
    </span>
  );
}
