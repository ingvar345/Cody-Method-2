import servicesHero from "@/assets/services-hero.webp?url";

const ServicesHero = () => {
  return (
    <section className="relative flex items-center justify-center min-h-[60vh] md:min-h-0 md:h-[50vh] py-24 md:py-0">
      <img
        src={servicesHero}
        alt="Athletic training"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 text-center px-5 pt-16 md:pt-20">
        <h1 className="font-heading text-foreground text-[48px] sm:text-[64px] md:text-[96px] leading-[1] uppercase">
          <span className="block hero-animate">OUR</span>
          <span className="block hero-animate hero-animate-delay-1 text-accent">
            SERVICES
          </span>
        </h1>
        <p className="hero-animate hero-animate-delay-2 text-muted-foreground text-base sm:text-lg md:text-xl leading-relaxed mt-5 max-w-xl mx-auto">
          Each program is built around your goals, needs, and training parameters.
        </p>
      </div>
    </section>
  );
};

export default ServicesHero;
