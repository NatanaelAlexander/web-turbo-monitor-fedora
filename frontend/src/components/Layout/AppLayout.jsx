import { Zap } from "lucide-react";
import { Outlet } from "react-router-dom";
import AnimatedGradientText from "../ui/AnimatedGradientText.jsx";
import DotPattern from "../ui/DotPattern.jsx";
import AppDock from "./AppDock.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

export default function AppLayout() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <DotPattern />
      <header className="sticky top-0 z-20 overflow-visible border-b border-border/80 bg-background/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card">
              <Zap className="size-5 text-primary" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-semibold tracking-tight">
                <AnimatedGradientText>Switch Turbo</AnimatedGradientText>
              </h1>
              <p className="text-xs text-muted-foreground">Monitor local</p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 overflow-visible">
            <AppDock />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
