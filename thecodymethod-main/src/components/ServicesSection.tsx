import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import sportsOrthoPt from "@/assets/sports-ortho-pt.webp";
import personalTraining from "@/assets/personal-training.webp";
import sportsPerformance from "@/assets/sports-performance.webp";
import returnToPlay from "@/assets/return-to-play.webp";
import injuryRisk from "@/assets/injury-risk.webp";

const services = [
  {
    title: "SPORTS & ORTHOPEDIC PT",
    features: ["Collaborative evaluation", "Performance-driven treatment", "Return-to-sport focus"],
    detailHref: "/services/sports-orthopedic-physical-therapy/index.html",
    image: sportsOrthoPt,
  },
  {
    title: "PERSONAL TRAINING",
    features: ["Goal-driven programming", "Sport & lifestyle focused", "Intentional & personalized"],
    detailHref: "/services/personal-training/index.html",
    image: personalTraining,
  },
  {
    title: "SPORTS PERFORMANCE TRAINING",
    features: ["Speed & power development", "Sport-specific programming", "Competition schedule aligned"],
    detailHref: "/services/sports-performance-training/index.html",
    image: sportsPerformance,
  },
  {
    title: "RETURN-TO-RUN & PLAY",
    features: ["Structured progressions", "Clearance when truly ready", "Resilience-focused"],
    detailHref: "/services/return-to-run-return-to-play/index.html",
    image: returnToPlay,
  },
  {
    title: "INJURY RISK REDUCTION",
    features: ["Movement screening", "Corrective programming", "Proactive injury prevention"],
    detailHref: "/services/injury-risk-reduction-movement-optimization/index.html",
    image: injuryRisk,
  },
];

const ServicesSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { ref: sectionRef, isVisible } = useScrollAnimation();

  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth >= 768) setVisibleCount(3);
      else if (window.innerWidth >= 640) setVisibleCount(2);
      else setVisibleCount(1);
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  const maxIndex = Math.max(0, services.length - visibleCount);

  const scrollTo = (index: number) => {
    const clamped = Math.max(0, Math.min(index, maxIndex));
    setCurrentIndex(clamped);
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.scrollWidth / services.length;
      scrollRef.current.scrollTo({ left: cardWidth * clamped, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const cardWidth = scrollRef.current.scrollWidth / services.length;
    const idx = Math.round(scrollRef.current.scrollLeft / cardWidth);
    const clamped = Math.max(0, Math.min(idx, maxIndex));
    if (clamped !== currentIndex) setCurrentIndex(clamped);
  };

  const pageCount = maxIndex + 1;

  return (
    <section ref={sectionRef} className={`bg-background py-16 md:py-24 px-5 sm:px-8 md:px-16 animate-on-scroll ${isVisible ? "visible" : ""}`}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-10 md:mb-12">
        <div>
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-1.5 mb-5 md:mb-6">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-foreground text-sm">Our Services</span>
          </div>
          <h2 className="text-foreground font-heading text-3xl sm:text-4xl md:text-[52px] leading-[1.05] max-w-xl uppercase">
            Everything you need to
            <br />
            perform at your best
          </h2>
          <p className="text-muted-foreground text-sm md:text-base mt-4 md:mt-5 max-w-xl leading-relaxed">
            Each program is built around your goals, needs, and training parameters. Every service is delivered in 45-minute, 1-on-1 sessions.
          </p>
        </div>
        <a href="/services" className="inline-flex md:self-end items-center gap-2 border border-border rounded-full px-5 md:px-6 py-2.5 text-foreground text-sm hover:bg-secondary transition-colors w-fit">
          View All Services
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Cards slider */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        style={{ WebkitOverflowScrolling: "touch", scrollSnapType: "x proximity" }}
        className="flex gap-4 md:gap-5 overflow-x-auto md:overflow-hidden md:snap-x md:snap-mandatory scrollbar-none -mx-5 px-5 sm:mx-0 sm:px-0"
      >
        {services.map((service, i) => {
          return (
            <div
              key={i}
              className="relative min-w-[85%] sm:min-w-[60%] md:min-w-[calc(33.333%-14px)] snap-start rounded-2xl overflow-hidden flex flex-col justify-end group transition-transform duration-300 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-2xl"
              style={{ minHeight: 440 }}
            >
              {/* Background */}
              {service.image ? (
                <>
                  <img src={service.image} alt={service.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                </>
              ) : (
                <div className="absolute inset-0 bg-secondary/50" />
              )}

              <div className="relative z-10 p-7">
                <h3 className="text-foreground font-heading text-xl md:text-2xl tracking-wide mb-4">
                  {service.detailHref ? <a href={service.detailHref} className="hover:text-accent">{service.title}</a> : service.title}
                </h3>
                <ul className="space-y-2 mb-6">
                  {service.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-white/80 text-sm">
                      <span className="w-5 h-5 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                          <path d="M1 4L3.5 6.5L9 1" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="https://thecodymethod.janeapp.com/" target="_blank" rel="noopener noreferrer" className="btn-glow inline-flex items-center gap-2 bg-accent text-accent-foreground text-sm font-medium px-5 py-2.5 rounded-full hover:brightness-110 transition-all">
                  Book Now
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination & arrows */}
      <div className="flex items-center justify-between mt-8">
        {/* Dots */}
        <div className="flex items-center gap-2">
          {Array.from({ length: pageCount }).map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === currentIndex ? "w-8 bg-accent" : "w-2 bg-muted-foreground/40"
              }`}
            />
          ))}
        </div>

        {/* Arrows */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollTo(currentIndex - 1)}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors disabled:opacity-30"
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scrollTo(currentIndex + 1)}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:border-foreground transition-colors disabled:opacity-30"
            disabled={currentIndex === maxIndex}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
