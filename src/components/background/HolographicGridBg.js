"use client";

import { useEffect, useRef, useState } from "react";

export default function HolographicGridBg() {
  const canvasRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // Respect user's reduced-motion accessibility setting
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = null;
    let width = 0;
    let height = 0;
    let offset = 0;
    let isHidden = document.hidden;

    const resize = () => {
      // Cap DPR at 2 for crisp rendering without hurting mobile GPU performance
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawGrid = () => {
      // Deep dark navy base
      ctx.fillStyle = "#050816";
      ctx.fillRect(0, 0, width, height);

      // Subtle purple & cyan ambient glows
      const purpleGlow = ctx.createRadialGradient(
        width * 0.18,
        height * 0.15,
        10,
        width * 0.18,
        height * 0.15,
        Math.max(width, height) * 0.55
      );
      purpleGlow.addColorStop(0, "rgba(147, 51, 234, 0.22)");
      purpleGlow.addColorStop(1, "rgba(5, 8, 22, 0)");
      ctx.fillStyle = purpleGlow;
      ctx.fillRect(0, 0, width, height);

      const cyanGlow = ctx.createRadialGradient(
        width * 0.85,
        height * 0.2,
        10,
        width * 0.85,
        height * 0.2,
        Math.max(width, height) * 0.5
      );
      cyanGlow.addColorStop(0, "rgba(6, 182, 212, 0.18)");
      cyanGlow.addColorStop(1, "rgba(5, 8, 22, 0)");
      ctx.fillStyle = cyanGlow;
      ctx.fillRect(0, 0, width, height);

      // 3D perspective holographic floor grid
      const horizonY = height * 0.42;
      const vanishX = width * 0.5;
      const floorHeight = height - horizonY;

      // Horizon glow line
      const horizonGrad = ctx.createLinearGradient(0, horizonY, width, horizonY);
      horizonGrad.addColorStop(0, "rgba(168, 85, 247, 0)");
      horizonGrad.addColorStop(0.5, "rgba(34, 211, 238, 0.45)");
      horizonGrad.addColorStop(1, "rgba(168, 85, 247, 0)");
      ctx.strokeStyle = horizonGrad;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(width, horizonY);
      ctx.stroke();

      // Horizontal perspective lines moving toward viewer
      const rows = 16;
      for (let i = 0; i < rows; i++) {
        const raw = (i + offset) / rows;
        const depth = raw * raw; // Quadratic curve creates realistic 3D perspective
        const y = horizonY + depth * floorHeight;
        const alpha = 0.04 + depth * 0.24;

        ctx.strokeStyle =
          i % 2 === 0
            ? `rgba(34, 211, 238, ${alpha.toFixed(3)})`
            : `rgba(168, 85, 247, ${(alpha * 0.85).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Vertical perspective rays radiating from horizon center
      const cols = 18;
      const spread = width * 1.45;
      for (let j = -cols / 2; j <= cols / 2; j++) {
        const bottomX = vanishX + (j / (cols / 2)) * (spread / 2);
        const isCenter = j === 0;
        ctx.strokeStyle = isCenter
          ? "rgba(34, 211, 238, 0.26)"
          : "rgba(56, 189, 248, 0.14)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY);
        ctx.lineTo(bottomX, height);
        ctx.stroke();
      }

      // Soft bottom vignette for card readability
      const vignette = ctx.createLinearGradient(0, horizonY, 0, height);
      vignette.addColorStop(0, "rgba(5, 8, 22, 0.55)");
      vignette.addColorStop(0.5, "rgba(5, 8, 22, 0.15)");
      vignette.addColorStop(1, "rgba(5, 8, 22, 0.45)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, horizonY, width, floorHeight);

      offset = (offset + 0.006) % 1;
      animationId = window.requestAnimationFrame(drawGrid);
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (isHidden && animationId) {
        window.cancelAnimationFrame(animationId);
        animationId = null;
      } else if (!isHidden && !animationId) {
        animationId = window.requestAnimationFrame(drawGrid);
      }
    };

    resize();
    animationId = window.requestAnimationFrame(drawGrid);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (animationId) window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <div
        className="fixed inset-0 -z-10 pointer-events-none holo-grid-fallback"
        aria-hidden="true"
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    />
  );
}
