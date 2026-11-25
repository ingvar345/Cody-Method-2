import { ArrowRight, Check } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface ServiceDetailProps {
  id?: string;
  badge: string;
  title: string;
  titleAccent: string;
  description: string[];
  features: string[];
  image: string;
  detailHref?: string;
  reversed?: boolean;
}

const ServiceDetail = ({ id, badge, title, titleAccent, description, features, image, detailHref, reversed = false }: ServiceDetailProps) => {
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation();
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation();

  return (
    <section id={id} className="py-16 md:py-24 px-5 sm:px-8 md:px-16 scroll-mt-24">
      <div className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center ${reversed ? "direction-rtl" : ""}`}>
        {/* Image */}
        <div ref={imageRef} className={`${reversed ? "lg:order-2" : ""} animate-on-scroll ${imageVisible ? "visible" : ""}`}>
          <div className="rounded-2xl overflow-hidden group">
            <img
              src={image}
              alt={title}
              className="w-full h-[280px] sm:h-[400px] md:h-[500px] object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              loading="lazy"
            />
          </div>
        </div>

        {/* Content */}
        <div ref={contentRef} className={`${reversed ? "lg:order-1" : ""} animate-on-scroll ${contentVisible ? "visible" : ""}`} style={{ transitionDelay: "150ms" }}>
          <div className="inline-flex items-center gap-2 border border-foreground/20 rounded-full px-4 py-1.5 mb-5 md:mb-6">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-foreground text-sm tracking-wide">{badge}</span>
          </div>

          <h2 className="font-heading text-foreground text-[32px] sm:text-[40px] md:text-[56px] leading-[1] uppercase mb-1">
            {title}
          </h2>
          <h2 className="font-heading text-accent text-[32px] sm:text-[40px] md:text-[56px] leading-[1] uppercase mb-6 md:mb-8">
            {titleAccent}
          </h2>

          <div className="space-y-4 mb-6 md:mb-8">
            {description.map((paragraph, i) => (
              <p key={i} className="text-muted-foreground text-sm md:text-base leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="space-y-3 mb-8 md:mb-10">
            {features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-foreground text-sm">{feature}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <a href="https://thecodymethod.janeapp.com/" target="_blank" rel="noopener noreferrer" className="btn-glow bg-accent text-accent-foreground font-semibold px-7 md:px-8 py-3.5 md:py-4 rounded-full flex items-center gap-2 text-sm hover:brightness-110 transition-all w-fit">
              Book Now
              <ArrowRight className="w-4 h-4" />
            </a>
            {detailHref && (
              <a
                href={detailHref}
                aria-label={`Learn more about ${title.toLowerCase()} ${titleAccent.toLowerCase()}`}
                className="inline-flex items-center gap-2 border border-border rounded-full px-7 md:px-8 py-3.5 md:py-4 text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
              >
                Learn More
                <ArrowRight aria-hidden="true" className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetail;
