"use client";
import { useEffect, useRef, useState } from "react";

// SVG morphing animation between two paths
export default function MorphSVG({
  paths,
  duration = 2.2,
  stroke = "#3b82f6",
  strokeWidth = 4,
  width = 320,
  height = 60,
  style = {},
}) {
  const [index, setIndex] = useState(0);
  const [d, setD] = useState(paths[0]);
  const pathRef = useRef(null);

  useEffect(() => {
    let next = (index + 1) % paths.length;
    let anim;
    function morph() {
      setD(paths[next]);
      setIndex(next);
      next = (next + 1) % paths.length;
      anim = setTimeout(morph, duration * 1000);
    }
    anim = setTimeout(morph, duration * 1000);
    return () => clearTimeout(anim);
  }, [index, duration, paths]);

  return (
    <svg width={width} height={height} style={style}>
      <path
        ref={pathRef}
        d={d}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transition: `d ${duration}s cubic-bezier(.4,1.6,.6,1)` }}
      />
    </svg>
  );
}
