"use client";

import { useId, useState, type ReactNode } from "react";

const presets = [
  { label: "Cover", ry: -18 },
  { label: "Spine", ry: 72 },
  { label: "Fore-edge", ry: -100 },
  { label: "Back", ry: 162 },
];

/** Rotates the book inside it with a slider or presets — proves every face reads, even from one cover image. */
export function Turntable({ children, label }: { children: ReactNode; label: string }) {
  const [ry, setRy] = useState(-18);
  const id = useId();
  return (
    <figure className="flex flex-col items-center gap-6">
      <div className="grid h-[26rem] w-full place-items-center [perspective:1600px]" style={{ "--ry": `${ry}deg`, "--rx": "-6deg" } as React.CSSProperties}>
        {children}
      </div>
      <figcaption className="flex w-full max-w-sm flex-col gap-3 text-sm">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <input id={id} type="range" min={-180} max={180} value={ry} onChange={(e) => setRy(Number(e.target.value))} className="w-full accent-accent" />
        <div className="flex flex-wrap gap-2">
          {presets.map((p) => (
            <button key={p.label} type="button" onClick={() => setRy(p.ry)} aria-pressed={ry === p.ry} className="rounded-full border border-foreground/30 px-3 py-1.5 transition-colors hover:border-foreground aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent">
              {p.label}
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
