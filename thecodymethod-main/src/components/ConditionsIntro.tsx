import { Activity, Target, Users, TrendingUp } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const principles = [
  { icon: Activity, title: "Evidence-Based", desc: "Treatments grounded in the latest research and clinical evidence." },
  { icon: Target, title: "Performance-First", desc: "Every plan is built around getting you back to peak output." },
  { icon: Users, title: "Individualized Plans", desc: "No cookie-cutter protocols — your body, your program." },
  { icon: TrendingUp, title: "Long-Term Results", desc: "We focus on restoring capacity and building resilience — not just managing symptoms." },
];

const ConditionsIntro = () => {
  const { ref: leftRef, isVisible: leftVisible } = useScrollAnimation();
  const { ref: rightRef, isVisible: rightVisible } = useScrollAnimation();

  return (
    <section className="bg-background px-5 sm:px-6 md:px-16 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 border border-foreground/20 rounded-full px-4 py-1.5 mb-5">
          <span className="w-2 h-2 rounded-full bg-accent" />
          <span className="text-foreground text-sm tracking-wide">Our Approach</span>
        </div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-20">
          {/* Left */}
          <div ref={leftRef} className={`animate-on-scroll ${leftVisible ? "visible" : ""}`}>
            <h2 className="font-heading text-foreground text-[32px] sm:text-[44px] md:text-[56px] leading-[1.05] uppercase mb-5 md:mb-6">
              EVERY CONDITION TREATED WITH<br />
              <span className="text-accent">A PERFORMANCE-FIRST APPROACH</span>
            </h2>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-lg">
              At The Cody Method, every condition is treated with the same goal in mind: get you back to doing what you love — stronger, more resilient, and more confident than before. We focus on restoring capacity and building resilience — not just managing symptoms.
            </p>
          </div>

          {/* Right — principles */}
          <div ref={rightRef} className={`grid grid-cols-2 gap-5 md:gap-6 animate-on-scroll ${rightVisible ? "visible" : ""}`} style={{ transitionDelay: "150ms" }}>
            {principles.map((p) => (
              <div key={p.title} className="flex flex-col gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <p.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="text-foreground font-semibold text-sm uppercase tracking-wide">{p.title}</h3>
                <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConditionsIntro;
