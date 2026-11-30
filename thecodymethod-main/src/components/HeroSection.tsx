import { ChevronRight } from "lucide-react";
import heroBanner from "@/assets/hero-cody.webp?url";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat bg-[position:72%_center] md:bg-[position:75%_30%] xl:bg-[position:70%_35%]"
        style={{ backgroundImage: `url(${heroBanner})` }}
      />
      {/* Dark overlay - stronger on mobile for legibility */}
      <div className="absolute inset-0 bg-black/30 md:bg-black/10" />
      {/* Top gradient to protect navbar legibility */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-end px-5 sm:px-8 md:px-16 pb-20 md:pb-36">

        {/* Headline */}
        <h1 className="hero-animate font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white uppercase leading-[1.05] md:leading-[0.9] tracking-wide mb-5 md:mb-4 max-w-3xl">
          A MODERN
          <br />
          <span className="text-accent">ALTERNATIVE</span>
          <br />
          TO TRADITIONAL PT
          <br />
          AND TRAINING
        </h1>

        {/* Subtext */}
        <p className="hero-animate hero-animate-delay-1 text-white/90 text-lg sm:text-xl md:text-2xl font-medium leading-relaxed tracking-wide mb-6 md:mb-8 max-w-xl">
          Performance-driven rehab and training for athletes & active individuals in Manalapan, NJ
        </p>

        {/* CTA Button */}
        <div className="hero-animate hero-animate-delay-2">
          <a href="https://thecodymethod.janeapp.com/" target="_blank" rel="noopener noreferrer" className="btn-glow inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold text-sm tracking-wider px-7 md:px-8 py-3.5 md:py-4 rounded-lg hover:brightness-110 transition-all">
            BOOK NOW
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
