import { cn } from "../../lib/utils.js";

export default function DotPattern({ className }) {
  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 -z-10 opacity-[0.35] dark:opacity-[0.2]",
        className,
      )}
      style={{
        backgroundImage: `radial-gradient(circle, var(--border) 1px, transparent 1px)`,
        backgroundSize: "24px 24px",
      }}
    />
  );
}
