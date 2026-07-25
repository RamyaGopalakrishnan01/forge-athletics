import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { plans } from "../data/siteData";

export default function Membership() {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="membership" className="bg-ink py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Membership"
          align="center"
          title="Plans that scale with your ambition"
          description="No hidden fees. Cancel or upgrade anytime. Every plan starts with a free fitness assessment."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1} className="h-full">
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className={`relative h-full flex flex-col p-8 ${
                  plan.popular
                    ? "bg-ember text-ink lg:scale-105 shadow-2xl shadow-ember/30"
                    : "card-glass text-bone"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-ink text-bone text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 flex items-center gap-1.5">
                    <Star size={12} className="fill-ember text-ember" /> Most Popular
                  </span>
                )}
                <h3 className={`font-display text-2xl uppercase ${plan.popular ? "text-ink" : "text-bone"}`}>
                  {plan.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-4xl sm:text-5xl">{plan.price}</span>
                  <span className={`text-sm ${plan.popular ? "text-ink/70" : "text-smoke"}`}>{plan.period}</span>
                </div>

                <ul className="mt-8 space-y-3.5 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check size={17} className={plan.popular ? "text-ink shrink-0 mt-0.5" : "text-ember shrink-0 mt-0.5"} />
                      <span className={plan.popular ? "text-ink/90" : "text-smoke"}>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={scrollToContact}
                  className={`mt-8 w-full py-3.5 font-semibold text-sm uppercase tracking-wide transition-colors focus-ring ${
                    plan.popular
                      ? "bg-ink text-bone hover:bg-charcoal"
                      : "bg-bone text-ink hover:bg-ember hover:text-bone"
                  }`}
                >
                  Choose {plan.name}
                </button>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
