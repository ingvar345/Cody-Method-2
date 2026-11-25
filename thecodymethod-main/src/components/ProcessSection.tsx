import { ChevronRight, Check } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import processAssess from "@/assets/process-assess.webp";
import processPlan from "@/assets/process-plan.webp";
import processBuild from "@/assets/process-build.webp";
import processProgress from "@/assets/process-progress.webp";
import processPerform from "@/assets/process-perform.webp";

const steps = [
  {
    num: "01",
    title: "ASSESS",
    image: processAssess,
    features: ["How you move", "How you train", "How you recover"],
  },
  {
    num: "02",
    title: "PLAN",
    image: processPlan,
    features: ["Intentional planning", "Collaborative goal-setting", "Goal-driven roadmap"],
  },
  {
    num: "03",
    title: "BUILD",
    image: processBuild,
    features: ["Strength & power", "Capacity", "Resilience"],
  },
  {
    num: "04",
    title: "PROGRESS",
    image: processProgress,
    features: ["Progressive overload", "Ongoing reassessment", "Adaptive progression"],
  },
  {
    num: "05",
    title: "PERFORM",
    image: processPerform,
    features: ["Competition ready", "Perform with confidence", "Built to last"],
  },
];

const ProcessCard = ({ step, delay }: { step: typeof steps[0]; delay: number }) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`relative rounded-2xl overflow-hidden group animate-on-scroll ${isVisible ? "visible" : ""}`}
      style={{ minHeight: 460, transitionDelay: `${delay}ms` }}
    >
      {/* Background image */}
      <img
        src={step.image}
        alt={step.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

      {/* Step number badge */}
      <div className="absolute top-5 left-5 bg-black/50 backdrop-blur-sm text-foreground text-sm px-3.5 py-1.5 rounded-full border border-white/10">
        {step.num}
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-7">
        <h3 className="font-heading text-foreground text-[36px] uppercase mb-4">
          {step.title}
        </h3>
        <ul className="flex flex-col gap-2.5">
          {step.features.map((f, i) => (
            <li key={i} className="flex items-center gap-3 text-foreground/80 text-sm">
              <Check className="w-4 h-4 text-accent flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const ProcessSection = () => {
  const { ref: leftRef, isVisible: leftVisible } = useScrollAnimation();

  return (
    <section className="bg-background px-5 sm:px-6 md:px-16 py-16 md:py-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 md:gap-12">
        {/* Left sticky column */}
        <div ref={leftRef} className={`md:w-[42%] md:sticky md:top-[20vh] h-fit flex flex-col gap-6 md:gap-7 animate-on-scroll ${leftVisible ? "visible" : ""}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-foreground/20 rounded-full px-4 py-1.5 w-fit">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-foreground text-sm tracking-wide">Our Process</span>
          </div>

          {/* Heading */}
          <h2 className="font-heading text-foreground text-[36px] sm:text-[44px] md:text-[64px] leading-[1.05] uppercase">
            RAISING THE STANDARD IN REHABILITATION & TRAINING
          </h2>

          {/* Subtext */}
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-md">
            A proven path from pain and limitation back to performance.
          </p>

          {/* Button */}
          <a href="https://thecodymethod.janeapp.com/" target="_blank" rel="noopener noreferrer" className="btn-glow mt-2 bg-accent text-accent-foreground font-semibold px-7 md:px-8 py-3.5 md:py-4 rounded-full flex items-center gap-2 text-sm md:text-base w-fit hover:brightness-110 transition-all">
            Get Started
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>

        {/* Right scrolling cards */}
        <div className="md:w-[58%] flex flex-col gap-8 md:gap-16">
          {steps.map((step, i) => (
            <ProcessCard key={step.num} step={step} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
