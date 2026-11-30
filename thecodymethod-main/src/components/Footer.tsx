import { GoogleIcon, googleProfileUrl } from "./GoogleProfile";
import { ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background px-5 sm:px-6 md:px-16 pt-16 md:pt-20 pb-8">
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-[1.2fr_1fr_1fr_1fr] gap-10 md:gap-12 mb-12 md:mb-16">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-foreground text-2xl uppercase mb-4">
              THE <span className="text-accent">CODY</span> METHOD
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-6">
              Stop waiting to feel & perform your best. Start now. Start today.
            </p>
            <div className="flex items-center gap-3">
              {[
                { name: "instagram", href: "https://instagram.com/TheCodyMethod.DPT" },
                { name: "Google Business Profile", href: googleProfileUrl },
              ].map((social) => (
                <a
                  key={social.name}
                  aria-label={social.name}
                  href={social.href}
                  target={social.href !== "#" ? "_blank" : undefined}
                  rel={social.href !== "#" ? "noopener noreferrer" : undefined}
                  className="w-10 h-10 rounded-full border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/60 transition-colors"
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-foreground text-sm tracking-wider uppercase mb-5">Services</h4>
            <ul className="space-y-3">
              {[
                { name: "All Services", href: "/services" },
                { name: "Sports & Orthopedic PT", href: "/services/sports-orthopedic-physical-therapy/index.html" },
                { name: "Personal Training", href: "/services/personal-training/index.html" },
                { name: "Sports Performance Training", href: "/services/sports-performance-training/index.html" },
                { name: "Injury Risk Reduction", href: "/services/injury-risk-reduction-movement-optimization/index.html" },
                { name: "Return-to-Run & Play", href: "/services/return-to-run-return-to-play/index.html" },
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-muted-foreground text-sm hover:text-foreground transition-colors">{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading text-foreground text-sm tracking-wider uppercase mb-5">Company</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "/" },
                { name: "About", href: "/about" },
                { name: "Services", href: "/services" },
                { name: "Conditions We Treat", href: "/conditions" },
                { name: "Areas We Serve", href: "/areas-we-serve/index.html" },
                { name: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <a href={item.href} className="text-muted-foreground text-sm hover:text-foreground transition-colors">{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-foreground text-sm tracking-wider uppercase mb-5">Contact</h4>
            <ul className="space-y-3">
              <li><a href="mailto:cody@thecodymethod.com" className="text-muted-foreground text-sm hover:text-foreground transition-colors">cody@thecodymethod.com</a></li>
              <li><a href="tel:+19084158551" className="text-muted-foreground text-sm hover:text-foreground transition-colors">+1 908-415-8551</a></li>
              <li><a href={googleProfileUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground text-sm hover:underline">Manalapan, NJ</a></li>
              <li>
                <a href="https://thecodymethod.janeapp.com/" target="_blank" rel="noopener noreferrer" className="text-accent text-sm flex items-center gap-1 hover:brightness-110 transition-all">
                  Book a Session <ArrowRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border/30 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs">© 2025 The Cody Method – Sports Performance & Rehabilitation. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="text-muted-foreground text-xs hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="/terms" className="text-muted-foreground text-xs hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ name }: { name: string }) => {
  switch (name) {
    case "Google Business Profile": return <GoogleIcon />;
    case "instagram":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return null;
  }
};

export default Footer;
