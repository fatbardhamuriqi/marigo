import Image from "next/image";

const tones = {
  accent: "bg-accent text-on-accent",
  ink: "bg-foreground text-background",
  paper: "bg-background text-foreground",
} as const;

export type CoverTone = keyof typeof tones;

type BookCoverProps = {
  title: string;
  titleLang?: string;
  author: string;
  tone?: CoverTone;
  /** Licensed cover artwork. When absent, a typographic placeholder is shown. */
  image?: { src: string; alt: string };
};

/**
 * A book cover in a fixed 2:3 frame. Real artwork is letterboxed (object-contain)
 * so it keeps its natural proportions; otherwise a typographic placeholder renders.
 * The placeholder is decorative: the card shows title and author as real text.
 */
export function BookCover({ title, titleLang, author, tone = "accent", image }: BookCoverProps) {
  const frame = "relative aspect-[2/3] w-full overflow-hidden rounded-cover shadow-lg shadow-foreground/10";

  if (image) {
    return (
      <div className={frame}>
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 240px, 60vw" className="object-contain" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={`${frame} flex flex-col justify-between p-[11%] ${tones[tone]}`}>
      <span className="pointer-events-none absolute inset-[5%] border border-current opacity-25" />
      <span className="text-[0.625rem] font-semibold tracking-[0.16em] uppercase">{author}</span>
      <span lang={titleLang} className="font-serif text-2xl leading-[1.05] font-medium">
        {title}
      </span>
    </div>
  );
}
