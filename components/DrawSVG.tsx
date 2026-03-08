"use client";
import { useEffect, useRef } from "react";

// SVG line drawing animation (DrawSVG)
export default function DrawSVG({
  path,
  duration = 1.8,
  stroke = "#3b82f6",
  strokeWidth = 3,
  width = 320,
  height = 80,
  style = {},
}) {
  const pathRef = useRef(null);

  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const length = el.getTotalLength();
    el.style.strokeDasharray = length;
    el.style.strokeDashoffset = length;
    el.getBoundingClientRect(); // force reflow
    el.style.transition = `stroke-dashoffset ${duration}s cubic-bezier(.4,1.6,.6,1)`;
    el.style.strokeDashoffset = 0;
  }, [duration]);

  return (
    <svg width={width} height={height} style={style}>
      <path
        ref={pathRef}
        d={path}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
