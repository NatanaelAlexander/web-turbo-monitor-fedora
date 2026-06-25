import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "../../context/ThemeContext.jsx";
import { cn } from "../../lib/utils.js";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Activar modo claro" : "Activar modo oscuro"}
      className={cn(
        "relative flex size-10 items-center justify-center rounded-full border border-border",
        "bg-card text-foreground transition-colors hover:bg-muted",
      )}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -30, opacity: 0, scale: 0.8 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </motion.div>
    </button>
  );
}
