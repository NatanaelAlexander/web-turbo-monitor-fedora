import { Monitor } from "lucide-react";
import { useBeamGlow } from "../../hooks/useBeamGlow.js";

export default function CenterPcNode({ innerRef, hostname }) {
  const glow = useBeamGlow();

  const brilloBorde = 0.25 + glow * 0.55;
  const brilloSombra = 0.12 + glow * 0.5;
  const radioSombra = 10 + glow * 26;

  return (
    <div className="relative z-10 flex flex-col items-center gap-2">
      <div
        ref={innerRef}
        className="relative flex size-24 items-center justify-center sm:size-28"
      >
        <span className="absolute inset-0 rounded-full border border-primary/15" />
        <span className="absolute inset-2 rounded-full border border-primary/10" />
        <div
          className="relative flex size-16 items-center justify-center rounded-full border bg-card sm:size-20"
          style={{
            borderColor: `rgba(56, 189, 248, ${brilloBorde})`,
            boxShadow: [
              `0 0 ${radioSombra}px rgba(56, 189, 248, ${brilloSombra})`,
              `0 0 ${4 + glow * 10}px rgba(129, 140, 248, ${glow * 0.35})`,
              "0 4px 12px rgba(0, 0, 0, 0.15)",
            ].join(", "),
          }}
        >
          <Monitor
            className="size-8 sm:size-9"
            strokeWidth={1.5}
            style={{
              color: `rgba(125, 211, 252, ${0.65 + glow * 0.35})`,
              filter: `drop-shadow(0 0 ${4 + glow * 10}px rgba(56, 189, 248, ${0.25 + glow * 0.55}))`,
            }}
          />
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold tracking-tight text-foreground">Tu PC</p>
        {hostname && (
          <p className="mt-0.5 max-w-[8rem] truncate text-xs text-muted-foreground">
            {hostname}
          </p>
        )}
      </div>
    </div>
  );
}
