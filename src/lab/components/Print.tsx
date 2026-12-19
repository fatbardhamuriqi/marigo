"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

/**
 * EXPLORATION E4 — print grain and halftone. Lab only.
 *
 * One switch sets the treatment for every specimen on the page; another sets the
 * paper grain behind the page. Every treatment is a static layer: switching
 * cross-fades opacity, nothing is animated while you read or scroll.
 */
export type Treatment = "plain" | "grain" | "halftone";
export type Paper = "off" | "tile" | "overlay";

const treatments: { id: Treatment; label: string }[] = [
  { id: "plain", label: "Plain" },
  { id: "grain", label: "Grain" },
  { id: "halftone", label: "Halftone" },
];
const papers: { id: Paper; label: string }[] = [
  { id: "off", label: "None" },
  { id: "tile", label: "Printed into the background" },
  { id: "overlay", label: "Fixed overlay" },
];

function Segmented<T extends string>({ label, options, value, onChange }: { label: string; options: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="pr-switch" role="group" aria-label={label}>
      <span className="pr-switch__label" aria-hidden="true">
        {label}
      </span>
      <div className="pr-switch__options">
        {options.map((o) => (
          <button key={o.id} type="button" aria-pressed={o.id === value} onClick={() => onChange(o.id)} className="pr-switch__btn">
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function PrintLab({ children, initial = "halftone" }: { children: ReactNode; initial?: Treatment }) {
  const [treatment, setTreatment] = useState<Treatment>(initial);
  const [paper, setPaper] = useState<Paper>("off");

  return (
    <div className="pr-page" data-treatment={treatment} data-paper={paper}>
      <div className="pr-controls">
        <div className="pr-controls__inner">
          <Segmented label="Imagery" options={treatments} value={treatment} onChange={setTreatment} />
          <Segmented label="Page paper" options={papers} value={paper} onChange={setPaper} />
        </div>
      </div>
      {children}
    </div>
  );
}

/**
 * One specimen. The subject is rendered twice: once as it is, once as the source
 * of the halftone. The halftone is a CSS screen: a blurred greyscale copy plus a
 * grid of radial dots, added together and thresholded with contrast(), then
 * coloured with two blend layers (paper and ink).
 */
export function Printed({ children, ink, cell = 7, className = "" }: { children: ReactNode; ink: string; cell?: number; className?: string }) {
  return (
    <div className={`pr-frame ${className}`} style={{ "--pr-ink": ink, "--pr-cell": `${cell}px` } as CSSProperties}>
      <div className="pr-layer pr-plain">{children}</div>
      <div className="pr-layer pr-ht" aria-hidden="true">
        <div className="pr-ht__src">{children}</div>
      </div>
      <div className="pr-layer pr-ht-paper" aria-hidden="true" />
      <div className="pr-layer pr-ht-ink" aria-hidden="true" />
      <div className="pr-layer pr-grain" aria-hidden="true" />
    </div>
  );
}
