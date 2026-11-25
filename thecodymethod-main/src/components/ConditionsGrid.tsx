import { useState } from "react";
import { ArrowRight, X, CheckCircle2 } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import sportsInjuriesImage from "@/assets/condition-sports-injuries.webp";
import runningInjuriesImage from "@/assets/condition-running-injuries.webp";
import hipLowerBackImage from "@/assets/condition-hip-lower-back.webp";
import kneePainImage from "@/assets/condition-knee-pain.webp";
import shoulderRotatorCuffImage from "@/assets/condition-shoulder-rotator-cuff.webp";
import neckUpperBackImage from "@/assets/condition-neck-upper-back.webp";
import postSurgicalImage from "@/assets/condition-post-surgical.webp";
import performanceOptimizationImage from "@/assets/condition-performance-optimization.webp";

const conditions = [
  {
    title: "SPORTS INJURIES",
    image: sportsInjuriesImage,
    description: "Sprains, strains, tears, and impact injuries treated through progressive loading and sport-specific rehab — designed to get you back to training and competition safely and confidently.",
    details: "Whether you've rolled an ankle at practice or sustained a more significant injury, sports rehab requires a structured, progressive approach. We start with a detailed assessment of your injury and sport demands, then build a plan that evolves as you progress — restoring strength, stability, and sport-specific traits so you can return prepared, not just cleared.",
    treatments: ["Progressive loading", "Strength & mobility development", "Sport-specific movement retraining", "Return-to-play preparation and testing"],
  },
  {
    title: "RUNNING INJURIES",
    image: runningInjuriesImage,
    description: "Running injuries are rarely random — they're the result of load exceeding tissue capacity. Treatment is focused on progressive loading, strength development, and smart return to run programming — so you can keep moving forward without setbacks.",
    details: "We build a targeted plan around your training and current capacity, allowing you to continue running while progressively rebuilding strength, tolerance, and efficiency.",
    treatments: ["Progressive loading and return-to-run programming", "Strength and capacity development", "Training load management", "Ongoing program progression"],
  },
  {
    title: "KNEE PAIN",
    image: kneePainImage,
    description: "ACL tears, patellar tendinopathy, meniscus tears — structured programs that restore stability, strength, and confidence in your knee.",
    details: "The knee is one of the most commonly injured joints in sport. Whether you're dealing with anterior knee pain, a ligament injury, or post-surgical recovery, our approach focuses on rebuilding quad strength & function, restoring full range of motion, and developing trust in the joint again.",
    treatments: ["Quadriceps & hamstring strengthening", "Proprioception & balance training", "Patellar tendon loading programs", "ACL rehab milestone testing"],
  },
  {
    title: "HIP & LOWER BACK",
    image: hipLowerBackImage,
    description: "Addressing disc, nerve, soft tissue, and bone-related problems through loaded mobility work, core stability, and progressive loading strategies.",
    details: "Hip and lower back pain can go hand-in-hand. We take a thorough approach to identify whether the issue is driven by stiffness, weakness, nerve compression, movement pattern, or a combination — then build a progressive plan that gets you out of pain and back to full function.",
    treatments: ["Spinal mobilization and manipulation", "Core stability & motor control training", "Hip mobility & strengthening", "Nerve gliding & desensitization techniques"],
  },
  {
    title: "SHOULDER PAIN",
    image: shoulderRotatorCuffImage,
    description: "Impingement, tears, and instability treated with targeted rotator cuff strengthening and scapular control exercises.",
    details: "Shoulder injuries require patience and persistence. From chronic rotator cuff tendinopathy to post-dislocation instability and everything in between, we combine hands-on therapy with a structured strengthening program that progressively challenges the shoulder through its full range of motion under load.",
    treatments: ["Rotator cuff & scapular strengthening", "Manual therapy & joint mobilization", "Overhead movement retraining", "Throwing & lifting return protocols"],
  },
  {
    title: "NECK & UPPER BACK",
    image: neckUpperBackImage,
    description: "Neck and upper back pain that develops when movement demands exceed current capacity — addressed through targeted movement and strength to reduce irritation and build lasting tolerance.",
    details: "Neck and upper back pain is increasingly common, often driven by repetitive positions, stress, and decreased movement variability. We take a structured, progressive approach to restoring mobility, building strength and endurance, and helping you move with more freedom & less irritation in both daily life & training.",
    treatments: ["Cervical & thoracic mobility work", "Neck, upper back, and postural strength development", "Postural endurance and capacity training", "Ergonomic & lifestyle guidance"],
  },
  {
    title: "POST-SURGICAL REHAB",
    image: postSurgicalImage,
    description: "Structured return-to-performance programs after ACL reconstruction, shoulder surgery, spinal procedures, and more.",
    details: "Surgery is only half the battle — rehab is where results are made. We work closely with your surgeon's guidelines to build a phased program that takes you from early-stage healing all the way through to full performance. Every milestone is tested, not guessed.",
    treatments: ["Phase-based rehabilitation protocols", "Range of motion & scar tissue management", "Progressive strength & power development", "Return-to-sport testing & clearance"],
  },
  {
    title: "PERFORMANCE OPTIMIZATION",
    image: performanceOptimizationImage,
    description: "Not injured? We help athletes move better, lift heavier, and perform at their ceiling through movement screening and targeted programming.",
    details: "You don't need to be injured to benefit from expert movement coaching. Our performance optimization service identifies your weak links, mobility restrictions, and movement inefficiencies — then builds a targeted plan to help you move better, train harder, and stay injury-free.",
    treatments: ["Movement screening", "Mobility & flexibility programming", "Strength & power periodization", "Injury prevention & prehab strategies"],
  },
];

const ConditionCard = ({ condition, index, onClick }: { condition: typeof conditions[0]; index: number; onClick: () => void }) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`relative rounded-2xl overflow-hidden group cursor-pointer animate-on-scroll transition-transform duration-300 hover:scale-[1.03] hover:-translate-y-1 ${isVisible ? "visible" : ""}`}
      style={{ aspectRatio: "3/4", transitionDelay: `${index * 80}ms` }}
      onClick={onClick}
    >
      <img
        src={condition.image}
        alt={condition.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-5 flex flex-col">
        <h3 className="font-heading text-foreground text-sm sm:text-lg md:text-xl uppercase mb-2 md:mb-2.5 leading-tight">
          {condition.title}
        </h3>
        <button className="inline-flex items-center gap-1.5 bg-accent text-accent-foreground text-[10px] sm:text-xs font-semibold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full hover:brightness-110 transition-all w-fit">
          See Details
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

const ConditionsGrid = () => {
  const [selected, setSelected] = useState<typeof conditions[number] | null>(null);

  return (
    <section className="bg-background px-5 sm:px-6 md:px-16 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
          {conditions.map((condition, i) => (
            <ConditionCard
              key={condition.title}
              condition={condition}
              index={i}
              onClick={() => setSelected(condition)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8"
          onClick={() => setSelected(null)}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <div
            className="relative z-10 bg-background border border-foreground/10 rounded-2xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Hero image */}
            <div className="relative h-72 md:h-80">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-background/80 flex items-center justify-center hover:bg-background transition-colors"
              >
                <X className="w-4 h-4 text-foreground" />
              </button>

              {/* Title overlaid on image */}
              <div className="absolute bottom-6 left-8 right-8">
                <h3 className="font-heading text-foreground text-4xl md:text-5xl uppercase">
                  {selected.title}
                </h3>
              </div>
            </div>

            {/* Content */}
            <div className="px-5 sm:px-8 md:px-10 pb-8 md:pb-10 pt-4 space-y-6 md:space-y-8">
              <div>
                <h4 className="text-accent text-xs font-semibold uppercase tracking-widest mb-3">Overview</h4>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                  {selected.description}
                </p>
              </div>

              <div>
                <h4 className="text-accent text-xs font-semibold uppercase tracking-widest mb-3">How We Treat It</h4>
                <p className="text-foreground/80 text-sm md:text-base leading-relaxed">
                  {selected.details}
                </p>
              </div>

              <div>
                <div>
                  <h4 className="text-accent text-xs font-semibold uppercase tracking-widest mb-4">What's Included</h4>
                  <ul className="space-y-3">
                    {selected.treatments.map((t) => (
                      <li key={t} className="flex items-start gap-3">
                        <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                        <span className="text-foreground/80 text-sm">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <a href="https://thecodymethod.janeapp.com/" target="_blank" rel="noopener noreferrer" className="btn-glow inline-flex items-center justify-center sm:justify-start gap-2 bg-accent text-accent-foreground text-sm font-semibold px-6 sm:px-8 py-3.5 rounded-full hover:brightness-110 transition-all w-fit">
                  Book a Session
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setSelected(null)}
                  className="text-muted-foreground text-sm font-medium hover:text-foreground transition-colors w-fit"
                >
                  Back to All Conditions
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ConditionsGrid;
