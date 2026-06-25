import { ArrowRight, Flame, Loader2, Snowflake } from "lucide-react";
import { motion } from "framer-motion";
import MagicCard from "../ui/MagicCard.jsx";
import { cn } from "../../lib/utils.js";

const TEMAS = {
  frio: {
    Icon: Snowflake,
    indice: "01",
    acento: "from-sky-400 via-cyan-300 to-blue-500",
    icono: "from-sky-500/25 via-cyan-400/10 to-transparent text-sky-400",
    anillo: "border-sky-400/25 shadow-[0_0_24px_-6px_rgba(56,189,248,0.45)]",
    marca: "text-sky-500/[0.07]",
    boton: {
      borde: "border-sky-400/35",
      fondo: "bg-gradient-to-b from-sky-500/15 via-sky-500/5 to-transparent",
      texto: "text-sky-300",
      brillo: "via-sky-200/10",
    },
  },
  rendimiento: {
    Icon: Flame,
    indice: "02",
    acento: "from-amber-400 via-orange-400 to-rose-500",
    icono: "from-orange-500/25 via-amber-400/10 to-transparent text-orange-400",
    anillo: "border-orange-400/30 shadow-[0_0_24px_-6px_rgba(251,146,60,0.4)]",
    marca: "text-orange-500/[0.07]",
    boton: {
      borde: "border-orange-400/35",
      fondo: "bg-gradient-to-b from-orange-500/15 via-orange-500/5 to-transparent",
      texto: "text-orange-300",
      brillo: "via-amber-200/10",
    },
  },
};

export default function ModeCard({ titulo, descripcion, accion, etiqueta, variante, busy }) {
  const tema = TEMAS[variante] ?? TEMAS.frio;
  const { Icon } = tema;

  return (
    <MagicCard hover={false} className="relative flex min-h-[19rem] flex-col overflow-hidden p-0 sm:min-h-[20rem]">
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-80",
          tema.acento,
        )}
      />
      <div
        className="pointer-events-none absolute -right-8 -top-10 size-40 rounded-full blur-3xl opacity-40"
        style={{
          background: variante === "frio" ? "rgba(56,189,248,0.08)" : "rgba(251,146,60,0.08)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
        style={{
          backgroundImage: "radial-gradient(circle, var(--border) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
          maskImage: "linear-gradient(135deg, black 0%, transparent 55%)",
        }}
      />

      <span
        className={cn(
          "pointer-events-none absolute bottom-4 right-5 select-none font-mono text-7xl font-bold leading-none tracking-tighter sm:text-8xl",
          tema.marca,
        )}
      >
        {tema.indice}
      </span>

      <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div
            className={cn(
              "flex size-12 items-center justify-center rounded-2xl border bg-gradient-to-br",
              tema.icono,
              tema.anillo,
            )}
          >
            <Icon className="size-5" strokeWidth={1.75} />
          </div>
          <span className="pt-1 font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-muted-foreground/80">
            Perfil
          </span>
        </div>

        <div className="mt-6 flex-1">
          <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-[1.35rem]">
            {titulo}
          </h3>
          <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-muted-foreground">
            {descripcion}
          </p>
        </div>

        <motion.button
          type="button"
          disabled={busy}
          onClick={accion}
          whileTap={{ scale: 0.985 }}
          className={cn(
            "group/btn relative mt-8 w-full overflow-hidden rounded-xl border px-5 py-3.5",
            "transition-all duration-300",
            "disabled:cursor-not-allowed disabled:opacity-45",
            tema.boton.borde,
            tema.boton.fondo,
            "hover:border-opacity-60 hover:shadow-lg",
            variante === "frio"
              ? "hover:shadow-sky-500/10"
              : "hover:shadow-orange-500/10",
          )}
        >
          <span
            className={cn(
              "relative z-10 flex items-center justify-center gap-2 text-sm font-medium tracking-wide",
              tema.boton.texto,
            )}
          >
            {busy ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Aplicando…
              </>
            ) : (
              <>
                {etiqueta}
                <ArrowRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
              </>
            )}
          </span>
          <span
            className={cn(
              "pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent to-transparent opacity-0 transition-all duration-700 group-hover/btn:translate-x-full group-hover/btn:opacity-100",
              tema.boton.brillo,
            )}
          />
        </motion.button>
      </div>
    </MagicCard>
  );
}
