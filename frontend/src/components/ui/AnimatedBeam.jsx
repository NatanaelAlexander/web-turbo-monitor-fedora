import { useEffect, useId, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils.js";

function edgePoint(rect, containerRect, side) {
  const left = rect.left - containerRect.left;
  const top = rect.top - containerRect.top;
  const cx = left + rect.width / 2;
  const cy = top + rect.height / 2;

  switch (side) {
    case "left":
      return { x: left, y: cy };
    case "right":
      return { x: left + rect.width, y: cy };
    case "top":
      return { x: cx, y: top };
    case "bottom":
      return { x: cx, y: top + rect.height };
    default:
      return { x: cx, y: cy };
  }
}

export default function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 5,
  delay = 0,
  pathColor = "var(--border)",
  pathWidth = 2,
  pathOpacity = 0.35,
  gradientStartColor = "#38bdf8",
  gradientStopColor = "#818cf8",
  repeat = Infinity,
  repeatDelay = 0,
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
  fromSide = "center",
  toSide = "center",
  breathe = true,
}) {
  const id = useId();
  const [pathD, setPathD] = useState("");
  const [svgDimensions, setSvgDimensions] = useState({ width: 0, height: 0 });

  const gradientCoordinates = reverse
    ? {
        x1: ["90%", "-10%"],
        x2: ["100%", "0%"],
        y1: ["0%", "0%"],
        y2: ["0%", "0%"],
      }
    : {
        x1: ["10%", "110%"],
        x2: ["0%", "100%"],
        y1: ["0%", "0%"],
        y2: ["0%", "0%"],
      };

  useEffect(() => {
    const updatePath = () => {
      if (!containerRef.current || !fromRef.current || !toRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const rectA = fromRef.current.getBoundingClientRect();
      const rectB = toRef.current.getBoundingClientRect();

      const svgWidth = containerRect.width;
      const svgHeight = containerRect.height;
      setSvgDimensions({ width: svgWidth, height: svgHeight });

      const start = edgePoint(rectA, containerRect, fromSide);
      const end = edgePoint(rectB, containerRect, toSide);

      const startX = start.x + startXOffset;
      const startY = start.y + startYOffset;
      const endX = end.x + endXOffset;
      const endY = end.y + endYOffset;

      const controlY = startY - curvature;
      setPathD(
        `M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`,
      );
    };

    const resizeObserver = new ResizeObserver(updatePath);
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    if (fromRef.current) resizeObserver.observe(fromRef.current);
    if (toRef.current) resizeObserver.observe(toRef.current);

    updatePath();
    const raf = requestAnimationFrame(() => {
      updatePath();
      requestAnimationFrame(updatePath);
    });
    window.addEventListener("resize", updatePath);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener("resize", updatePath);
    };
  }, [
    containerRef,
    fromRef,
    toRef,
    curvature,
    startXOffset,
    startYOffset,
    endXOffset,
    endYOffset,
    fromSide,
    toSide,
  ]);

  if (!pathD) return null;

  const PathBase = breathe ? motion.path : "path";
  const baseProps = breathe
    ? {
        animate: { strokeOpacity: [pathOpacity * 0.5, pathOpacity * 1.6, pathOpacity * 0.5] },
        transition: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
      }
    : { strokeOpacity: pathOpacity };

  return (
    <svg
      fill="none"
      width={svgDimensions.width}
      height={svgDimensions.height}
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "pointer-events-none absolute top-0 left-0 z-0 transform-gpu",
        className,
      )}
      viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
    >
      <PathBase
        d={pathD}
        stroke={pathColor}
        strokeWidth={pathWidth}
        strokeLinecap="round"
        fill="none"
        {...baseProps}
      />
      <path
        d={pathD}
        strokeWidth={pathWidth}
        stroke={`url(#${id})`}
        strokeOpacity="1"
        strokeLinecap="round"
        fill="none"
      />
      <defs>
        <motion.linearGradient
          className="transform-gpu"
          id={id}
          gradientUnits="userSpaceOnUse"
          initial={{ x1: "0%", x2: "0%", y1: "0%", y2: "0%" }}
          animate={{
            x1: gradientCoordinates.x1,
            x2: gradientCoordinates.x2,
            y1: gradientCoordinates.y1,
            y2: gradientCoordinates.y2,
          }}
          transition={{
            delay,
            duration,
            ease: [0.16, 1, 0.3, 1],
            repeat,
            repeatDelay,
          }}
        >
          <stop stopColor={gradientStartColor} stopOpacity="0" />
          <stop stopColor={gradientStartColor} />
          <stop offset="32.5%" stopColor={gradientStopColor} />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
}
