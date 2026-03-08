"use client";
import { useEffect, useRef } from "react";

// Minimal white line cursor trail
export default function CursorBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let prev: { x: number | null; y: number | null } = { x: null, y: null };

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener("resize", resize);

    function onMouseMove(e: MouseEvent) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (prev.x !== null && prev.y !== null) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(e.clientX, e.clientY);
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2.2;
        ctx.shadowColor = "#fff";
        ctx.shadowBlur = 8;
        ctx.globalAlpha = 0.85;
        ctx.stroke();
        ctx.restore();
      }

      prev.x = e.clientX;
      prev.y = e.clientY;
    }

    window.addEventListener("mousemove", onMouseMove);

    function onMouseLeave() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      prev.x = null;
      prev.y = null;
    }

    window.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
        transition: "filter 0.2s",
      }}
    />
  );
}
