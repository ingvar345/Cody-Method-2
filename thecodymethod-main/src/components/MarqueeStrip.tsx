
const items = [
  "PERFORMANCE-DRIVEN",
  "BUILT TOGETHER",
  "PROGRESS WITH PURPOSE",
  "INTENTIONAL TRAINING",
  "RESILIENT BY DESIGN",
];

const MarqueeStrip = () => {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="bg-accent overflow-hidden py-7 animate-on-scroll">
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
