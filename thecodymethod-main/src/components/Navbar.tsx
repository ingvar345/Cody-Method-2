import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "ABOUT", href: "/about" },
  { label: "SERVICES", href: "/services" },
  { label: "CONDITIONS WE TREAT", href: "/conditions" },
  { label: "AREAS WE SERVE", href: "/areas-we-serve/index.html" },
  { label: "CONTACT & FAQS", href: "/contact" },
];

function ServicesMenu({ mobile = false }: { mobile?: boolean }) {
  return (
    <details className={mobile ? "services-menu stacked" : "services-menu"}>
      <summary>Services</summary>
      <div className="services-list">
        <a href="/services">All services</a>
        <a href="/services/sports-orthopedic-physical-therapy/index.html">Sports &amp; Orthopedic Physical Therapy</a>
        <a href="/services/sports-performance-training/index.html">Sports Performance Training</a>
        <a href="/services/personal-training/index.html">Personal Training</a>
        <a href="/services/injury-risk-reduction-movement-optimization/index.html">Injury Risk Reduction &amp; Movement Optimization</a>
        <a href="/services/return-to-run-return-to-play/index.html">Return-to-Run &amp; Return-to-Play</a>
      </div>
    </details>
  );
}
const NavContent = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a href="/" className="flex-shrink-0">
        <img src={logo} alt="The Cody Method" className="h-16 md:h-20 w-auto" />
      </a>

      <div className="flex items-center gap-3 md:gap-8">
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => link.label === "SERVICES" ? <ServicesMenu key={link.href} /> : (
            <a
              key={link.href}
              href={link.href}
              className="text-white text-sm font-medium tracking-wider hover:opacity-80 transition-opacity"
            >
              {link.label}
            </a>
          ))}
        </div>
        <a href="https://thecodymethod.janeapp.com/" target="_blank" rel="noopener noreferrer">
          <Button
            variant="outline"
            className="border-white/80 bg-transparent text-white text-xs md:text-sm font-medium tracking-wider rounded-md px-4 md:px-6 py-2 hover:bg-white/10 hover:text-white"
          >
            BOOK NOW
          </Button>
        </a>

        {/* Mobile menu */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <button
              className="text-white p-2 -mr-2"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-background border-border/30 overflow-y-auto w-[280px] sm:w-[320px]">
            <nav className="flex flex-col gap-2 mt-12">
              {navLinks.map((link) => link.label === "SERVICES" ? <ServicesMenu key={link.href} mobile /> : (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-foreground text-base font-medium tracking-wider py-3 border-b border-border/30 hover:text-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://thecodymethod.janeapp.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 bg-accent text-accent-foreground font-semibold tracking-wider text-sm px-6 py-3.5 rounded-md text-center hover:brightness-110 transition-all"
              >
                BOOK NOW
              </a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

const Navbar = () => {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.85);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav className="absolute top-0 left-0 right-0 z-40 flex items-center justify-between px-5 md:px-16 py-4 md:py-6">
        <NavContent />
      </nav>

      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 md:px-16 py-3 md:py-4 bg-background/95 backdrop-blur-md border-b border-border/20 transition-transform duration-300 ${
          pastHero ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <NavContent />
      </nav>
    </>
  );
};

export default Navbar;
