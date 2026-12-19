"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Pointer-responsive region (Spec 002, exception E-02). Writes CSS custom properties
 * only — no React state, no re-renders — so the physical book and any
 * depth-layered children respond on the compositor:
 *   --tilt-x / --tilt-y (deg), --tx / --ty (-1…1), --lift (0…1).
 * Mouse and pen only: touch keeps native scrolling. Skipped under reduced motion.
 * Keyboard parity: focus inside the region lifts it, like hover.
 */
export function Tilt({
  children,
  max = 10,
  lift = true,
  className = "",
  style,
}: {
  children: ReactNode;
  max?: number;
  lift?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const set = (vars: Record<string, string>) => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      for (const [k, v] of Object.entries(vars)) el.style.setProperty(k, v);
    });
  };
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rest = () => set({ "--tilt-x": "0deg", "--tilt-y": "0deg", "--tx": "0", "--ty": "0", "--lift": "0" });

  return (
    <div
      ref={ref}
      data-tilt=""
      className={className}
      style={style}
      onPointerMove={(e) => {
        if (e.pointerType === "touch" || reduced()) return;
        const r = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        set({
          "--tilt-x": `${(-ny * max).toFixed(2)}deg`,
          "--tilt-y": `${(nx * max).toFixed(2)}deg`,
          "--tx": nx.toFixed(3),
          "--ty": ny.toFixed(3),
          "--lift": lift ? "1" : "0",
        });
      }}
      onPointerLeave={rest}
      onFocus={() => lift && !reduced() && set({ "--lift": "1" })}
      onBlur={rest}
    >
      {children}
    </div>
  );
}
