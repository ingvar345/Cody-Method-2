import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import aboutBusiness from "@/assets/about-business.webp";

const AboutBusiness = () => {
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation();
  const { ref: textRef, isVisible: textVisible } = useScrollAnimation();

  return (
    <section className="bg-background px-5 sm:px-6 md:px-16 py-16 md:py-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 md:gap-16 items-center">
        {/* Image */}
        <div ref={imageRef} className={`w-full md:w-1/2 animate-on-scroll ${imageVisible ? "visible" : ""}`}>
          <div className="rounded-2xl overflow-hidden group">
            <img
              src={aboutBusiness}
              alt="Manual therapy session"
              className="w-full h-[320px] sm:h-[400px] md:h-[520px] object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              loading="lazy"
            />
          </div>
        </div>

        {/* Text */}
        <div ref={textRef} className={`w-full md:w-1/2 flex flex-col gap-5 animate-on-scroll ${textVisible ? "visible" : ""}`} style={{ transitionDelay: "150ms" }}>
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 border border-foreground/20 rounded-full px-4 py-1.5 w-fit">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-foreground text-sm tracking-wide">The Cody Method</span>
            </div>
            <a
              href="https://thecodymethod.janeapp.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-accent text-accent-foreground rounded-full px-4 py-1.5 w-fit text-sm tracking-wide font-semibold hover:brightness-110 transition-all"
            >
              Book Now
            </a>
          </div>

          <h2 className="font-heading text-foreground text-[32px] sm:text-[40px] md:text-[56px] leading-[1.05] uppercase">
            A MODERN ALTERNATIVE TO TRADITIONAL PHYSICAL THERAPY
          </h2>

          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            The Cody Method was built from firsthand experience with the physical and mental demands of sport, injury, and recovery. Traditional rehabilitation often stops when pain decreases — not when performance is truly restored. Athletes were cleared to return before they felt ready, active individuals were left unsure how to train safely, and many people cycled through recurring injuries without ever fully building the capacity needed to stay healthy.
          </p>

          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            The Cody Method was created to bridge that gap — integrating rehabilitation, strength training, and performance development into one seamless process. Every program is personalized, collaborative, and goal-driven, guiding clients from pain and limitation back to training, competition, and everyday life stronger, more resilient, and more confident than before.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutBusiness;
