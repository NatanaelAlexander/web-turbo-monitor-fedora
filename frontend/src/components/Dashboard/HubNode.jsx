import { forwardRef } from "react";
import { cn } from "../../lib/utils.js";

const HubNode = forwardRef(function HubNode({ className, children }, ref) {
  return (
    <div
      ref={ref}
      className={cn(
        "relative z-10 flex h-[7.5rem] w-[13.5rem] flex-col gap-3.5 rounded-2xl border border-border bg-card p-4 shadow-sm sm:w-[14rem]",
        className,
      )}
    >
      {children}
    </div>
  );
});

export default HubNode;
