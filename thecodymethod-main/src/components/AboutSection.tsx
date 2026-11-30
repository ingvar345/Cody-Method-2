import { ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import coachImage from "@/assets/coach-portrait.webp";

const credentials = [
  "Doctor of Physical Therapy",
  "Strength & Conditioning Coach",
  "Former Division I Athlete",
  "B.S. Exercise Science",
];

const AboutSection = () => {
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation();
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();

  return (
    <section className="bg-background px-5 sm:px-6 md:px-16 py-16 md:py-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
        {/* Left - Image */}
        <div ref={imageRef} className={`w-full md:w-[45%] relative rounded-2xl overflow-hidden animate-on-scroll ${imageVisible ? "visible" : ""}`} style={{ minHeight: 380 }}>
          <img
            src={coachImage}
            alt="Cody Wiener PT, DPT"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            width={800}
            height={960}
          />
          {/* Bottom overlay with name */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-5 md:p-6 pt-16">
            <h3 className="text-foreground font-semibold text-base md:text-lg">Cody Wiener</h3>
            <p className="text-muted-foreground text-xs md:text-sm">Doctor of Physical Therapy | Strength & Conditioning Coach | Former Division I Athlete</p>
          </div>
        </div>

        {/* Right - Content */}
        <div ref={contentRef} className={`w-full md:w-[55%] bg-secondary/30 rounded-2xl border border-border/30 p-6 sm:p-8 md:p-12 flex flex-col justify-center gap-5 md:gap-6 animate-on-scroll ${contentVisible ? "visible" : ""}`} style={{ transitionDelay: "150ms" }}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-foreground/20 rounded-full px-4 py-1.5 w-fit">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-foreground text-sm tracking-wide">Meet Cody</span>
          </div>

          {/* Heading */}
          <h2 className="font-heading text-foreground text-[40px] sm:text-[52px] md:text-[64px] leading-[1] uppercase">
            MEET CODY
          </h2>

          {/* Paragraphs */}
          <div className="flex flex-col gap-4 md:gap-5 text-muted-foreground text-sm md:text-[15px] leading-relaxed">
            <p>
              Cody Wiener is a Doctor of Physical Therapy, strength & conditioning coach, personal trainer, and former Division I football player at the University of Delaware who understands firsthand what it takes to train, compete, perform, and recover at a high level.
            </p>
            <p>
              Through years of experience working with professional, collegiate, high school, and recreational athletes, Cody recognized a major gap in traditional healthcare: rehabilitation often stops once pain decreases, not when performance is truly restored. The Cody Method was created to fill that gap.
            </p>
            <p>
              Every session is conducted one-on-one, without aides or handoffs, allowing for deep assessment, precise coaching, and a program built specifically around each individual's goals, sport, and lifestyle.
            </p>
          </div>

          {/* Credentials */}
          <div>
            <p className="text-muted-foreground text-xs tracking-[0.2em] uppercase mb-3">Credentials</p>
            <div className="flex flex-wrap gap-2 md:gap-2.5">
              {credentials.map((cred) => (
                <span
                  key={cred}
                  className="inline-flex items-center gap-2 border border-border/50 rounded-full px-3 md:px-4 py-1.5 md:py-2 text-foreground text-xs md:text-sm"
                >
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  {cred}
                </span>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-2">
            <a href="https://thecodymethod.janeapp.com/" target="_blank" rel="noopener noreferrer" className="btn-glow bg-accent text-accent-foreground font-semibold px-6 md:px-7 py-3.5 rounded-full flex items-center justify-center sm:justify-start gap-2 text-sm hover:brightness-110 transition-all w-fit">
              Work With Cody
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="/about" className="text-foreground flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors w-fit">
              Learn More
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
