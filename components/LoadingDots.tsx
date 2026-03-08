
"use client";
import { useEffect, useState } from "react";

// Simple dynamic loading animation (dots)
export default function LoadingDots({
  color = "#3b82f6",
  size = 16,
  speed = 0.5,
  style = {},
}) {
  const [dot, setDot] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setDot((d) => (d + 1) % 4), speed * 400);
    return () => clearInterval(interval);
  }, [speed]);
  return (
    <span style={{ display: "inline-block", ...style }}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            width: size,
            height: size,
            margin: "0 2px",
            borderRadius: "50%",
            background: color,
            opacity: dot === i ? 1 : 0.3,
            transform: dot === i ? "scale(1.2)" : "scale(0.9)",
            transition: "all 0.3s cubic-bezier(.4,1.6,.6,1)",
          }}
        />
      ))}
    </span>
  );
}
