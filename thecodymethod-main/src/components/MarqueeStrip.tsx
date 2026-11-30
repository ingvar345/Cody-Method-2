import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const items = [
  "PERFORMANCE-DRIVEN",
  "BUILT TOGETHER",
  "PROGRESS WITH PURPOSE",
  "INTENTIONAL TRAINING",
  "RESILIENT BY DESIGN",
];

const MarqueeStrip = () => {
  const repeated = [...items, ...items, ...items, ...items];
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div ref={ref} className={`bg-accent overflow-hidden py-7 animate-on-scroll ${isVisible ? "visible" : ""}`}>
      <div className="flex animate-marquee whitespace-nowrap">
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center text-accent-foreground font-heading text-xl md:text-2xl tracking-wide">
            <span className="px-6">{item}</span>
            <span className="text-accent-foreground/60">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeStrip;
