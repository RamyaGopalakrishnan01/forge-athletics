import { Target, Eye, ShieldCheck } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import useCountUp from "../hooks/useCountUp";
import { stats } from "../data/siteData";

function StatCounter({ stat }) {
  const { ref, value } = useCountUp(stat.value);
  return (
    <div ref={ref} className="border-l border-white/10 pl-5">
      <div className="font-display text-4xl sm:text-5xl text-bone">
        {value.toLocaleString()}
        <span className="text-ember">{stat.suffix}</span>
      </div>
      <div className="mt-2 text-xs sm:text-sm text-smoke uppercase tracking-widest">{stat.label}</div>
    </div>
  );
}

const pillars = [
  {
    icon: Target,
    title: "Our Mission",
    body: "To build the strongest version of every member through elite coaching, honest programming, and a culture that holds you accountable.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    body: "To be the benchmark for performance training in South India — where results are measured, not promised.",
  },
  {
    icon: ShieldCheck,
    title: "Why Choose Us",
    body: "Certified coaches, small-group attention, and a facility engineered for serious training — not just a place to check in.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-ink py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="About Forge"
          title="Built for people who train with intent"
          description="FORGE ATHLETICS was founded on a simple idea: strength is earned in the details. Every program, coach, and rep here exists to move you closer to a body and mindset that can handle pressure."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="card-glass p-7 h-full">
                <p.icon className="text-ember" size={28} strokeWidth={1.75} />
                <h3 className="font-display text-xl uppercase text-bone mt-5">{p.title}</h3>
                <p className="mt-3 text-sm text-smoke leading-relaxed">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 border-t border-white/10 pt-10">
            {stats.map((stat) => (
              <StatCounter key={stat.label} stat={stat} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
