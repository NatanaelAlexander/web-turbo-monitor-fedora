import { Activity, Gauge, PackageCheck, Terminal } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";
import { Dock, DockIcon } from "../ui/Dock.jsx";
import { cn } from "../../lib/utils.js";

const links = [
  { to: "/", label: "Monitoreo", icon: Activity, end: true },
  { to: "/perfiles", label: "Perfiles", icon: Gauge },
  { to: "/fastfetch", label: "Fastfetch", icon: Terminal },
  { to: "/requisitos", label: "Requisitos", icon: PackageCheck },
];

export default function AppDock({ className }) {
  const location = useLocation();

  return (
    <Dock
      className={className}
      iconSize={36}
      iconMagnification={50}
      iconDistance={110}
      direction="middle"
    >
      {links.map((link) => {
        const Icon = link.icon;
        const activo = link.end
          ? location.pathname === link.to
          : location.pathname.startsWith(link.to);

        return (
          <DockIcon
            key={link.to}
            className={cn(
              "group/icon relative",
              activo && "bg-primary/15 ring-1 ring-primary/30",
            )}
          >
            <span
              className={cn(
                "pointer-events-none absolute -top-10 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border px-2.5 py-1 text-[10px] font-medium opacity-0 shadow-lg transition-opacity duration-200",
                "bg-card text-foreground",
                "group-hover/icon:opacity-100",
              )}
            >
              {link.label}
            </span>
            <NavLink
              to={link.to}
              end={link.end}
              aria-label={link.label}
              className={cn(
                "flex size-full items-center justify-center rounded-full outline-none transition-colors",
                activo ? "text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Icon className="size-[46%] max-h-5 max-w-5" strokeWidth={activo ? 2.25 : 1.75} />
            </NavLink>
          </DockIcon>
        );
      })}
    </Dock>
  );
}
