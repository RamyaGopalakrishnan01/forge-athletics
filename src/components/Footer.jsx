import { Flame, MapPin, Phone, Mail } from "lucide-react";
import { InstagramIcon, FacebookIcon, YoutubeIcon, TwitterIcon } from "./SocialIcons";
import { brand, programs } from "../data/siteData";

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-charcoal border-t border-white/10 pt-16 pb-8 relative overflow-hidden">
      <div className="forge-divider absolute top-0 inset-x-0" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <Flame className="text-ember" size={26} />
            <span className="font-display text-xl text-bone">{brand.name}</span>
          </div>
          <p className="mt-4 text-sm text-smoke leading-relaxed max-w-xs">
            A premium strength &amp; performance gym built for people who take training seriously.
          </p>
          <div className="flex gap-3 mt-5">
            {[InstagramIcon, FacebookIcon, YoutubeIcon, TwitterIcon].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="w-9 h-9 flex items-center justify-center border border-white/15 text-smoke hover:text-ember hover:border-ember transition-colors focus-ring"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-widest uppercase text-bone mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-smoke">
            {["About", "Programs", "Membership", "Trainers", "Gallery", "Contact"].map((label) => (
              <li key={label}>
                <button
                  onClick={() => scrollTo(`#${label.toLowerCase()}`)}
                  className="hover:text-ember transition-colors focus-ring"
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-widest uppercase text-bone mb-4">Programs</h4>
          <ul className="space-y-2.5 text-sm text-smoke">
            {programs.slice(0, 6).map((p) => (
              <li key={p.title}>{p.title}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm tracking-widest uppercase text-bone mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-smoke">
            <li className="flex gap-2.5"><MapPin size={16} className="text-ember shrink-0 mt-0.5" /> {brand.address}</li>
            <li className="flex gap-2.5"><Phone size={16} className="text-ember shrink-0 mt-0.5" /> {brand.phone}</li>
            <li className="flex gap-2.5"><Mail size={16} className="text-ember shrink-0 mt-0.5" /> {brand.email}</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-smoke text-center sm:text-left">
          Demo Website Created by <span className="text-bone font-medium">Parallel Insights</span>
        </p>
        <p className="text-xs text-smoke/70 text-center sm:text-right">
          This is a demonstration website created for portfolio purposes.
        </p>
      </div>
    </footer>
  );
}
