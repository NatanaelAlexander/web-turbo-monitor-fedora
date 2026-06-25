import { motion } from "framer-motion";
import { cn } from "../../lib/utils.js";

function actualizarSpotlight(evento) {
  const rect = evento.currentTarget.getBoundingClientRect();
  evento.currentTarget.style.setProperty("--mouse-x", `${evento.clientX - rect.left}px`);
  evento.currentTarget.style.setProperty("--mouse-y", `${evento.clientY - rect.top}px`);
}

function limpiarSpotlight(evento) {
  evento.currentTarget.style.removeProperty("--mouse-x");
  evento.currentTarget.style.removeProperty("--mouse-y");
}

export default function MagicCard({ children, className, gradient = false, hover = true }) {
  return (
    <motion.article
      data-magic-card
      onMouseMove={gradient && hover ? actualizarSpotlight : undefined}
      onMouseLeave={gradient && hover ? limpiarSpotlight : undefined}
      whileHover={hover ? { y: -2 } : undefined}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={cn(
        "group/magic relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm",
        hover &&
          "transition-shadow duration-300 hover:shadow-md dark:shadow-none dark:hover:shadow-[0_0_0_1px_rgba(56,189,248,0.15)]",
        className,
      )}
    >
      {gradient && hover && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/magic:opacity-100"
          style={{
            background:
              "radial-gradient(320px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(56,189,248,0.1), transparent 45%)",
          }}
        />
      )}
      {hover && (
        <div className="pointer-events-none absolute inset-px rounded-[15px] border border-transparent bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/magic:opacity-100" />
      )}
      <div className="relative z-10">{children}</div>
    </motion.article>
  );
}
