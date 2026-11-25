import conditionsHero from "@/assets/conditions-hero.webp";

const ConditionsHero = () => {
  return (
    <section className="relative flex items-center justify-center min-h-[60vh] md:min-h-0 md:h-[50vh] py-24 md:py-0">
      <img
        src={conditionsHero}
        alt="Physical therapy treatment"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 text-center px-5 pt-16 md:pt-20">
        <h1 className="hero-animate font-heading text-foreground text-[48px] sm:text-[64px] md:text-[96px] leading-[1] uppercase">
          CONDITIONS WE
        </h1>
        <h1 className="hero-animate hero-animate-delay-1 font-heading text-accent text-[48px] sm:text-[64px] md:text-[96px] leading-[1] uppercase">
          TREAT
        </h1>
        <p className="hero-animate hero-animate-delay-2 text-muted-foreground text-base sm:text-lg md:text-xl leading-relaxed mt-5 max-w-xl mx-auto">
          Sport, orthopedic, and performance-related injuries treated with a performance-first approach.
        </p>
      </div>
    </section>
  );
};

export default ConditionsHero;
