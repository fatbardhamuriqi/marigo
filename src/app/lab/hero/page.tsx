import { HeroTable, HeroTypeset } from "@/lab/components/Heroes";

export const metadata = { title: "Hero" };

function Label({ n, title, note }: { n: string; title: string; note: string }) {
  return (
    <div className="border-y border-foreground/10 bg-foreground/[0.03]">
      <p className="mx-auto max-w-wide px-4 py-3 text-sm sm:px-6 lg:px-8">
        <strong className="font-semibold">
          {n} — {title}.
        </strong>{" "}
        <span className="text-muted">{note}</span>
      </p>
    </div>
  );
}

export default function HeroLab() {
  return (
    <>
      <Label n="Variant B (recommended)" title="Typeset" note="Books set into the headline as glyphs; sized in em so the composition scales with the type. Move the pointer, then scroll." />
      <HeroTypeset />
      <Label n="Variant A" title="Reading table" note="A still life at three depths; each layer answers pointer and scroll at its own rate." />
      <div className="[&_h1]:sr-only-not">
        <HeroTable />
      </div>
    </>
  );
}
