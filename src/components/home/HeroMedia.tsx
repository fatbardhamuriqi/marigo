import Image from "next/image";
import type { HeroImage } from "@/content/home";

// Book spines for the placeholder composition: height (% of shelf space), width (% of panel), tone.
const spines = [
  { h: 74, w: 5.5, tone: "bg-accent" },
  { h: 86, w: 7, tone: "bg-foreground" },
  { h: 80, w: 5, tone: "bg-background" },
  { h: 92, w: 6.5, tone: "bg-accent-strong" },
  { h: 70, w: 5, tone: "bg-muted" },
  { h: 84, w: 6, tone: "bg-surface" },
  { h: 0, w: 4, tone: "" }, // gap between groups
  { h: 78, w: 6, tone: "bg-foreground" },
  { h: 88, w: 5.5, tone: "bg-accent" },
  { h: 72, w: 6.5, tone: "bg-background" },
] as const;

const stack = ["bg-accent-strong", "bg-background", "bg-foreground", "bg-accent"] as const;

/**
 * Hero media slot. Renders the provided photograph, or a clearly labelled,
 * token-coloured placeholder that preserves the intended layout and proportions.
 */
export function HeroMedia({ image }: { image?: HeroImage | null }) {
  const frame = "relative aspect-[4/3] overflow-hidden rounded-media lg:aspect-square";

  if (image) {
    return (
      <div className={frame}>
        <Image src={image.src} alt={image.alt} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
      </div>
    );
  }

  return (
    <figure className={`${frame} bg-border`}>
      <div aria-hidden="true" className="absolute inset-0">
        {/* Shelf contents */}
        <div className="absolute inset-x-[9%] top-[20%] bottom-[27%] flex items-end gap-[0.8%]">
          {spines.map((spine, index) => (
            <span
              key={index}
              className={`relative block shrink-0 rounded-t-[1px] ${spine.tone} ${spine.h ? "before:absolute before:inset-x-0 before:top-[12%] before:h-[2.5%] before:bg-on-accent/30" : ""}`}
              style={{ height: `${spine.h}%`, width: `${spine.w}%` }}
            />
          ))}
          <span className="ml-auto flex h-[34%] w-[24%] flex-col justify-end gap-[3%]">
            {stack.map((tone, index) => (
              <span
                key={tone}
                className={`block h-[22%] rounded-[1px] ${tone}`}
                style={{ marginLeft: `${(index % 2) * 6}%`, marginRight: `${((index + 1) % 2) * 4}%` }}
              />
            ))}
          </span>
        </div>
        {/* Shelf plank */}
        <div className="absolute inset-x-[5%] bottom-[23%] h-[4%] rounded-[1px] bg-muted" />
      </div>
      <figcaption className="absolute bottom-4 left-4 rounded-full bg-surface-light px-3 py-1.5 text-xs font-medium text-muted">
        Prototype placeholder · Photography to come
      </figcaption>
    </figure>
  );
}
