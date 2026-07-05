import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "light",
}: SectionHeadingProps) {
  const titleColor = tone === "light" ? "text-cocoa" : "text-cream";
  const subtitleColor = tone === "light" ? "text-bark/80" : "text-cream/70";

  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      <p className="mb-3 flex items-center justify-center gap-3 text-sm font-bold tracking-widest text-honey">
        <span className="h-px w-8 bg-honey/60" aria-hidden="true" />
        {eyebrow}
        <span className="h-px w-8 bg-honey/60" aria-hidden="true" />
      </p>
      <h2
        className={`font-display text-4xl font-bold leading-snug sm:text-5xl ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-4 text-lg leading-relaxed ${subtitleColor}`}>
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
