import React, { createContext, useContext, useMemo, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "../../lib/utils.js";

const DEFAULT_SIZE = 40;
const DEFAULT_MAGNIFICATION = 64;
const DEFAULT_DISTANCE = 150;

const DockContext = createContext(null);

export const dockVariants =
  "flex h-12 w-max items-center justify-center gap-1 overflow-visible px-1";

const Dock = React.forwardRef(function Dock(
  {
    className,
    children,
    iconSize = DEFAULT_SIZE,
    iconMagnification = DEFAULT_MAGNIFICATION,
    disableMagnification = false,
    iconDistance = DEFAULT_DISTANCE,
    direction = "middle",
    ...props
  },
  ref,
) {
  const mouseX = useMotionValue(Infinity);

  const value = useMemo(
    () => ({
      mouseX,
      size: iconSize,
      magnification: iconMagnification,
      disableMagnification,
      distance: iconDistance,
    }),
    [mouseX, iconSize, iconMagnification, disableMagnification, iconDistance],
  );

  return (
    <DockContext.Provider value={value}>
      <motion.div
        ref={ref}
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        {...props}
        className={cn(dockVariants, className, {
          "items-start": direction === "top",
          "items-center": direction === "middle",
          "items-end": direction === "bottom",
        })}
      >
        {children}
      </motion.div>
    </DockContext.Provider>
  );
});

function DockIcon({ className, children, ...props }) {
  const ctx = useContext(DockContext);
  const ref = useRef(null);

  const size = ctx?.size ?? DEFAULT_SIZE;
  const magnification = ctx?.magnification ?? DEFAULT_MAGNIFICATION;
  const disableMagnification = ctx?.disableMagnification ?? false;
  const distance = ctx?.distance ?? DEFAULT_DISTANCE;
  const mouseX = ctx?.mouseX;

  const padding = Math.max(6, size * 0.2);
  const defaultMouseX = useMotionValue(Infinity);

  const distanceCalc = useTransform(mouseX ?? defaultMouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const targetSize = disableMagnification ? size : magnification;

  const sizeTransform = useTransform(
    distanceCalc,
    [-distance, 0, distance],
    [size, targetSize, size],
  );

  const scaleSize = useSpring(sizeTransform, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  return (
    <motion.div
      ref={ref}
      style={{ width: scaleSize, height: scaleSize, padding }}
      className={cn(
        "flex aspect-square cursor-pointer items-center justify-center rounded-full",
        disableMagnification && "transition-colors hover:bg-muted",
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

DockIcon.displayName = "DockIcon";
Dock.displayName = "Dock";

export { Dock, DockIcon };
