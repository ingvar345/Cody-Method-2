import { ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import ctaBanner from "@/assets/cta-banner.webp";

const CTASection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      ref={ref}
      className={`relative mx-5 sm:mx-6 md:mx-12 rounded-2xl overflow-hidden animate-on-scroll ${isVisible ? "visible" : ""}`}
      style={{ minHeight: 480 }}
    >
      {/* Background image */}
      <img
        src={ctaBanner}
        alt="Athletes training"
        className="absolute inset-0 w-full h-full object-cover object-[70%_center] md:object-center"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/30 md:from-black/60 md:via-black/25 md:to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-6 sm:px-10 md:px-16 py-14 md:py-16" style={{ minHeight: 480 }}>
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-foreground/20 rounded-full px-4 py-1.5 w-fit mb-5 md:mb-6">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span className="text-foreground text-sm tracking-wide">Start Today</span>
        </div>

        <h2 className="font-heading text-foreground text-[36px] sm:text-[48px] md:text-[80px] leading-[1] uppercase max-w-2xl mb-2">
          STOP WAITING TO FEEL
        </h2>
        <h2 className="font-heading text-accent text-[36px] sm:text-[48px] md:text-[80px] leading-[1] uppercase max-w-2xl mb-5 md:mb-6">
          & PERFORM YOUR BEST
        </h2>

        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-md mb-7 md:mb-8">
          Start now. Start today. Book your first session with Cody and take the first step toward lasting results.
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
          <a href="https://thecodymethod.janeapp.com/" target="_blank" rel="noopener noreferrer" className="btn-glow bg-accent text-accent-foreground font-semibold px-7 md:px-8 py-3.5 md:py-4 rounded-full flex items-center justify-center sm:justify-start gap-2 text-sm hover:brightness-110 transition-all w-fit">
            Book Your First Session
            <ArrowRight className="w-4 h-4" />
          </a>
          <a href="/about" className="text-foreground flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors w-fit">
            Learn About The Method
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
