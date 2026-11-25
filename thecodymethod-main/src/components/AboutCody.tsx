import { Check } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import coachImage from "@/assets/coach-portrait.webp";

const credentials = [
  "Doctor of Physical Therapy (DPT)",
  "B.S. Exercise Science",
  "Strength & Conditioning Certified",
  "Former Division I Football Player, University of Delaware",
  "Experience with professional, collegiate, high school & recreational athletes",
];

const AboutCody = () => {
  const { ref: textRef, isVisible: textVisible } = useScrollAnimation();
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation();

  return (
    <section className="bg-background px-5 sm:px-6 md:px-16 py-16 md:py-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 md:gap-16 items-center">
        {/* Text */}
        <div ref={textRef} className={`w-full md:w-1/2 flex flex-col gap-5 order-2 md:order-1 animate-on-scroll ${textVisible ? "visible" : ""}`}>
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 border border-foreground/20 rounded-full px-4 py-1.5 w-fit">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-foreground text-sm tracking-wide">Meet Cody</span>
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
            CODY WIENER, PT, DPT<br />
            <span className="text-accent">DOCTOR OF PHYSICAL THERAPY</span>
          </h2>

          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Cody Wiener PT, DPT is a Doctor of Physical Therapy, strength & conditioning coach, personal trainer, and former Division I football player at the University of Delaware who understands firsthand what it takes to train, compete, recover, and perform at a high level.
          </p>

          <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
            Through years of experience working with professional, collegiate, high school, and recreational athletes — along with his own journey as a lifelong athlete — Cody recognized a major gap in traditional healthcare: rehabilitation often stops once pain decreases, not when performance is truly restored. The Cody Method was created to fill that gap, providing athletes and active individuals with a modern, performance-driven approach that seamlessly integrates rehab, training, and long-term resilience.
          </p>

          {/* Credentials */}
          <div className="flex flex-col gap-3 mt-2">
            {credentials.map((cred) => (
              <div key={cred} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-accent" />
                </div>
                <span className="text-foreground text-sm">{cred}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div ref={imageRef} className={`w-full md:w-1/2 order-1 md:order-2 animate-on-scroll ${imageVisible ? "visible" : ""}`} style={{ transitionDelay: "150ms" }}>
          <div className="rounded-2xl overflow-hidden group">
            <img
              src={coachImage}
              alt="Cody Wiener PT, DPT"
              className="w-full h-[320px] sm:h-[400px] md:h-[520px] object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCody;
