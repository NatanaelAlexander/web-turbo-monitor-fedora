import { cn } from "../../lib/utils.js";

export default function AnimatedGradientText({ children, className }) {
  return (
    <span
      className={cn(
        "animate-shimmer bg-gradient-to-r from-primary via-foreground to-primary bg-clip-text text-transparent",
        className,
      )}
    >
      {children}
    </span>
  );
}
