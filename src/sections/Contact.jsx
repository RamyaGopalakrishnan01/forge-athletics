import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Clock, MapPin, Send, MessageCircle, CheckCircle2 } from "lucide-react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { brand } from "../data/siteData";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo-only: no backend is wired up. Swap this for a real endpoint
    // (Netlify Forms, Formspree, etc.) when going to production.
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-ink py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Book your free trial today"
          description="Drop your details and a coach will call you within one business day, or reach us directly below."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-5 gap-8">
          <Reveal className="lg:col-span-2 flex flex-col gap-4">
            <div className="card-glass p-6 flex items-start gap-4">
              <Phone className="text-ember shrink-0" size={22} />
              <div>
                <p className="text-xs uppercase tracking-widest text-smoke">Phone</p>
                <p className="text-bone mt-1">{brand.phone}</p>
              </div>
            </div>
            <div className="card-glass p-6 flex items-start gap-4">
              <Mail className="text-ember shrink-0" size={22} />
              <div>
                <p className="text-xs uppercase tracking-widest text-smoke">Email</p>
                <p className="text-bone mt-1">{brand.email}</p>
              </div>
            </div>
            <div className="card-glass p-6 flex items-start gap-4">
              <MapPin className="text-ember shrink-0" size={22} />
              <div>
                <p className="text-xs uppercase tracking-widest text-smoke">Address</p>
                <p className="text-bone mt-1">{brand.address}</p>
              </div>
            </div>
            <div className="card-glass p-6 flex items-start gap-4">
              <Clock className="text-ember shrink-0" size={22} />
              <div className="w-full">
                <p className="text-xs uppercase tracking-widest text-smoke mb-2">Gym Timings</p>
                {brand.timings.map((t) => (
                  <div key={t.day} className="flex justify-between text-sm text-bone/90 py-1 border-b border-white/5 last:border-0">
                    <span>{t.day}</span>
                    <span className="text-smoke">{t.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent("Hi! I'd like to join FORGE ATHLETICS.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-ink py-4 font-semibold text-sm uppercase tracking-wide hover:opacity-90 transition-opacity focus-ring"
            >
              <MessageCircle size={18} /> Join Now on WhatsApp
            </a>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3 flex flex-col gap-6">
            <div className="relative w-full h-56 sm:h-64 card-glass overflow-hidden flex items-center justify-center">
              {/* Replace with a real embedded Google Map iframe using your gym's place ID */}
              <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center" />
              <div className="relative text-center">
                <MapPin className="text-ember mx-auto" size={28} />
                <p className="mt-2 text-sm text-bone font-medium">Google Maps Placeholder</p>
                <p className="text-xs text-smoke">Embed your live map here before deploying</p>
              </div>
            </div>

            <div className="card-glass p-7 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center text-center py-10"
                >
                  <CheckCircle2 className="text-ember" size={40} />
                  <h3 className="font-display text-2xl uppercase text-bone mt-4">Message Sent</h3>
                  <p className="text-sm text-smoke mt-2 max-w-sm">
                    Thanks, {form.name || "athlete"}. This is a demo form — no message was actually delivered.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-1">
                    <label htmlFor="name" className="text-xs uppercase tracking-widest text-smoke">Name</label>
                    <input
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      className="mt-2 w-full bg-transparent border-b border-white/20 py-2.5 text-bone focus:border-ember outline-none transition-colors focus-ring"
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="sm:col-span-1">
                    <label htmlFor="email" className="text-xs uppercase tracking-widest text-smoke">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      className="mt-2 w-full bg-transparent border-b border-white/20 py-2.5 text-bone focus:border-ember outline-none transition-colors focus-ring"
                      placeholder="you@email.com"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="text-xs uppercase tracking-widest text-smoke">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={handleChange}
                      className="mt-2 w-full bg-transparent border-b border-white/20 py-2.5 text-bone focus:border-ember outline-none transition-colors resize-none focus-ring"
                      placeholder="Tell us about your goals"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-ember text-bone px-8 py-3.5 font-semibold text-sm uppercase tracking-wide hover:bg-emberDark transition-colors focus-ring"
                    >
                      Send Message <Send size={16} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
