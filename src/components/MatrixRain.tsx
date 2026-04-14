"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "01アカサタナハマヤラワ0123456789";

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      return;
    }

    let drops: number[] = [];
    let animationFrameId = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const columns = Math.floor(canvas.width / 16);
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -25));
    };

    const drawRain = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.07)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#53ffa2";
      ctx.font = "16px var(--font-share-tech-mono), monospace";

      for (let i = 0; i < drops.length; i += 1) {
        const char = GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));
        const x = i * 16;
        const y = drops[i] * 16;

        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i] += 1;
      }

      animationFrameId = window.requestAnimationFrame(drawRain);
    };

    resizeCanvas();
    drawRain();
    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return <canvas id="matrixRain" ref={canvasRef} aria-hidden="true" />;
}
