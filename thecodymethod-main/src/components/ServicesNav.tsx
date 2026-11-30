const services = [
  { label: "Sports & Orthopedic PT", id: "training" },
  { label: "Sports Performance Training", id: "strategy" },
  { label: "Personal Training", id: "technique" },
  { label: "Injury Risk Reduction & Movement Optimization", id: "recovery" },
  { label: "Return-to-Run & Return-to-Play", id: "strength" },
];

const ServicesNav = () => {
  return (
    <div className="pt-12 md:pt-16 pb-4 md:pb-6 px-5 sm:px-8 md:px-16 animate-on-scroll">
      <div className="max-w-7xl mx-auto flex justify-start md:justify-center gap-2 md:gap-4 flex-nowrap md:flex-wrap overflow-x-auto scrollbar-none px-5 sm:px-0">
        {services.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-foreground/20 text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-all whitespace-nowrap flex-shrink-0"
          >
            {s.label}
          </a>
        ))}
      </div>
    </div>
  );
};

export default ServicesNav;
