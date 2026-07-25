import Reveal from "./Reveal";

// Consistent "eyebrow + headline" pattern used at the top of every section.
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}) {
  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-xl"}>
      <Reveal>
        <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.25em] uppercase text-ember">
          <span className="h-px w-6 bg-ember inline-block" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`font-display uppercase leading-[0.95] mt-4 text-4xl sm:text-5xl md:text-6xl ${
            light ? "text-bone" : "text-bone"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className="mt-5 text-smoke text-base sm:text-lg leading-relaxed">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
