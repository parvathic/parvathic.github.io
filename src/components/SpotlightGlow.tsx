"use client";

import { useEffect, useRef } from "react";

export default function SpotlightGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    const handleMouseMove = (e: MouseEvent) => {
      glow.style.setProperty("--spotlight-x", `${e.clientX}px`);
      glow.style.setProperty("--spotlight-y", `${e.clientY}px`);
      glow.style.setProperty("--spotlight-opacity", "1");
    };

    const handleMouseLeave = () => {
      glow.style.setProperty("--spotlight-opacity", "0");
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed inset-0 overflow-hidden pointer-events-none z-50"
      style={
        {
          "--spotlight-x": "50%",
          "--spotlight-y": "50%",
          "--spotlight-opacity": "0",
        } as React.CSSProperties
      }
    >
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(600px circle at var(--spotlight-x) var(--spotlight-y), rgba(34, 211, 238, 0.12), rgba(34, 211, 238, 0.04) 40%, transparent 70%)",
          opacity: "var(--spotlight-opacity)",
        }}
      />
    </div>
  );
}
