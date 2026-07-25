import { Quote } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { transformations } from "../data/siteData";

export default function SuccessStories() {
  return (
    <section id="success" className="bg-ink py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Real Results"
          title="Transformations, not testimonials alone"
          description="Every result below came from a program, a coach, and a member who showed up."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {transformations.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="card-glass p-5">
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="relative">
                    <img src={t.before} alt={`${t.name} before transformation`} className="w-full h-56 object-cover grayscale" />
                    <span className="absolute top-2 left-2 bg-ink/80 text-bone text-[10px] font-mono uppercase tracking-widest px-2 py-1">Before</span>
                  </div>
                  <div className="relative">
                    <img src={t.after} alt={`${t.name} after transformation`} className="w-full h-56 object-cover" />
                    <span className="absolute top-2 left-2 bg-ember text-bone text-[10px] font-mono uppercase tracking-widest px-2 py-1">After</span>
                  </div>
                </div>
                <div className="mt-5 flex items-start gap-2">
                  <Quote size={20} className="text-ember shrink-0" />
                  <p className="text-sm text-smoke italic leading-relaxed">{t.quote}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="font-display text-sm uppercase text-bone">{t.name}</span>
                  <span className="text-xs text-ember font-mono">{t.duration}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
