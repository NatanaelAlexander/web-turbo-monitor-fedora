import { cn } from "../../lib/utils.js";

export default function Terminal({ children, className }) {
  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-xl border border-border bg-background shadow-lg",
        className,
      )}
    >
      <div className="flex flex-col gap-y-2 border-b border-border p-4">
        <div className="flex flex-row gap-x-2">
          <div className="size-2 rounded-full bg-red-500" />
          <div className="size-2 rounded-full bg-yellow-500" />
          <div className="size-2 rounded-full bg-green-500" />
        </div>
      </div>
      <div className="max-h-[70vh] overflow-auto bg-[#0c0c0c] p-4 sm:p-5">
        {children}
      </div>
    </div>
  );
}
