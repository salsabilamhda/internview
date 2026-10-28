"use client";

import { useEffect, useRef } from "react";

export default function AuroraHeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let time = 0;

    const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false };

    const handleResize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect?.width || window.innerWidth;
      height = rect?.height || 680;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", handleResize);
    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener("mousemove", handleMouseMove);
      parent.addEventListener("mouseleave", handleMouseLeave);
    }
    handleResize();

    // Fluid Aurora color orbs (Organic, no harsh triangles)
    const orbs = [
      {
        baseX: 0.28,
        baseY: 0.38,
        radius: 340,
        speedX: 0.008,
        speedY: 0.012,
        color: "rgba(147, 197, 253, 0.45)", // Sky blue
      },
      {
        baseX: 0.72,
        baseY: 0.42,
        radius: 380,
        speedX: -0.009,
        speedY: 0.007,
        color: "rgba(191, 219, 254, 0.50)", // Light blue
      },
      {
        baseX: 0.50,
        baseY: 0.28,
        radius: 300,
        speedX: 0.011,
        speedY: -0.009,
        color: "rgba(96, 165, 250, 0.28)", // Vibrant blue
      },
      {
        baseX: 0.60,
        baseY: 0.65,
        radius: 280,
        speedX: -0.007,
        speedY: -0.011,
        color: "rgba(165, 180, 252, 0.22)", // Indigo tint
      },
    ];

    // Delicate floating light specks / motes
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * (width || 1200),
      y: Math.random() * (height || 680),
      size: Math.random() * 2 + 1,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: -Math.random() * 0.25 - 0.05,
      alpha: Math.random() * 0.5 + 0.2,
      pulse: Math.random() * 0.03 + 0.01,
    }));

    let isVisible = true;
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(canvas);

    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      time += 1;

      // Smooth mouse follow
      if (mouse.active) {
        mouse.x += (mouse.targetX - mouse.x) * 0.06;
        mouse.y += (mouse.targetY - mouse.y) * 0.06;
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Organic Fluid Aurora Mesh Blurs (100% curved and organic, NO TRIANGLES)
      orbs.forEach((orb, i) => {
        const driftX = Math.sin(time * orb.speedX + i * 2) * 55;
        const driftY = Math.cos(time * orb.speedY + i * 2) * 40;
        
        // Mouse gentle magnetic shift
        let mx = 0;
        let my = 0;
        if (mouse.active) {
          const dx = mouse.x - width * orb.baseX;
          const dy = mouse.y - height * orb.baseY;
          mx = dx * 0.08;
          my = dy * 0.08;
        }

        const ox = orb.baseX * width + driftX + mx;
        const oy = orb.baseY * height + driftY + my;

        const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.radius);
        grad.addColorStop(0, orb.color);
        grad.addColorStop(0.5, orb.color.replace(/[\d\.]+\)$/, "0.15)"));
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ox, oy, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // 2. Floating stardust particles
      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y < 0) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        const currentAlpha = p.alpha * (0.6 + Math.sin(time * p.pulse) * 0.4);
        ctx.fillStyle = `rgba(59, 130, 246, ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      if (parent) {
        parent.removeEventListener("mousemove", handleMouseMove);
        parent.removeEventListener("mouseleave", handleMouseLeave);
      }
      observer.disconnect();
    };
  }, []);

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />
      {/* Top fade */}
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/70 to-transparent pointer-events-none" />
    </div>
  );
}
