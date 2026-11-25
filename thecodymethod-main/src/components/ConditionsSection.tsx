import { ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import sportsInjuriesImage from "@/assets/condition-sports-injuries.webp";
import runningInjuriesImage from "@/assets/condition-running-injuries.webp";
import hipLowerBackImage from "@/assets/condition-hip-lower-back.webp";
import kneePainImage from "@/assets/condition-knee-pain.webp";
import shoulderRotatorCuffImage from "@/assets/condition-shoulder-rotator-cuff.webp";
import neckUpperBackImage from "@/assets/condition-neck-upper-back.webp";
import postSurgicalImage from "@/assets/condition-post-surgical.webp";
import performanceOptimizationImage from "@/assets/condition-performance-optimization.webp";

const conditions = [
  {
    title: "SPORTS INJURIES",
    image: sportsInjuriesImage,
  },
  {
    title: "RUNNING INJURIES",
    image: runningInjuriesImage,
  },
  {
    title: "KNEE PAIN",
    image: kneePainImage,
  },
  {
    title: "HIP & LOWER BACK",
    image: hipLowerBackImage,
  },
  {
    title: "SHOULDER PAIN",
    image: shoulderRotatorCuffImage,
  },
  {
    title: "NECK & UPPER BACK",
    image: neckUpperBackImage,
  },
  {
    title: "POST-SURGICAL REHAB",
    image: postSurgicalImage,
  },
  {
    title: "PERFORMANCE OPTIMIZATION",
    image: performanceOptimizationImage,
  },
];

const ConditionCard = ({ condition, index }: { condition: typeof conditions[0]; index: number }) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`relative rounded-2xl overflow-hidden group cursor-pointer animate-on-scroll transition-transform duration-300 hover:scale-[1.03] hover:-translate-y-1 ${isVisible ? "visible" : ""}`}
      style={{ aspectRatio: "3/4", transitionDelay: `${index * 80}ms` }}
    >
      <img
        src={condition.image}
        alt={condition.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="font-heading text-foreground text-xl md:text-2xl uppercase mb-2.5 leading-tight">
          {condition.title}
        </h3>
        <a href="/conditions" className="inline-flex items-center gap-1.5 bg-accent text-accent-foreground text-xs font-semibold px-4 py-2 rounded-full hover:brightness-110 transition-all">
          Learn More
          <ArrowRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};

const ConditionsSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();

  return (
    <section className="bg-background px-5 sm:px-6 md:px-16 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className={`flex items-start justify-between mb-14 animate-on-scroll ${headerVisible ? "visible" : ""}`}>
          <div>
            <div className="inline-flex items-center gap-2 border border-foreground/20 rounded-full px-4 py-1.5 mb-5">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-foreground text-sm tracking-wide">Conditions We Treat</span>
            </div>
            <h2 className="font-heading text-foreground text-[52px] md:text-[64px] leading-[1] uppercase mb-4">
              CONDITIONS WE TREAT
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed max-w-md">
              At The Cody Method, every condition is treated with the same goal in mind: get you back to doing what you love — stronger, more resilient, and more confident than before.
            </p>
          </div>
          <a href="/conditions" className="hidden md:inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold px-6 py-3 rounded-full text-sm hover:brightness-110 transition-all">
            View All Conditions
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Grid - 4 columns, 2 rows */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {conditions.map((condition, i) => (
            <ConditionCard key={condition.title} condition={condition} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConditionsSection;
