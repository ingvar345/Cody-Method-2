import Navbar from "@/components/Navbar";
import ServicesHero from "@/components/ServicesHero";
import ServicesNav from "@/components/ServicesNav";
import ServiceDetail from "@/components/ServiceDetail";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import sportsOrthoPt from "@/assets/sports-ortho-pt.webp";
import personalTraining from "@/assets/personal-training.webp";
import sportsPerformance from "@/assets/sports-performance.webp";
import returnToPlay from "@/assets/return-to-play.webp";
import injuryRisk from "@/assets/injury-risk.webp";

const services = [
  {
    id: "training",
    badge: "Physical Therapy",
    title: "SPORTS & ORTHOPEDIC",
    titleAccent: "PHYSICAL THERAPY",
    description: [
      "Comprehensive evaluation and treatment of sports and orthopedic injuries. Focused on restoring function and building capacity — not just managing symptoms — so you return to training and competition stronger than before.",
      "Every treatment plan is built around your goals, your sport, and your timeline. We don't just get you out of pain — we restore full function, build resilience, and prepare you to perform at your highest level.",
    ],
    features: [
      "Collaborative evaluation",
      "Performance-driven treatment",
      "Return-to-sport focus",
    ],
    detailHref: "/services/sports-orthopedic-physical-therapy/index.html",
    image: sportsOrthoPt,
  },
  {
    id: "strategy",
    badge: "Performance",
    title: "SPORTS PERFORMANCE",
    titleAccent: "TRAINING",
    description: [
      "Specialized programming for competitive athletes looking to improve speed, power, strength, and sport-specific performance. Developed around your competitive schedule and individual demands.",
      "Whether you're in-season, off-season, or preparing for a specific competition, every phase of your training is mapped to your calendar and designed to peak when it matters most.",
    ],
    features: [
      "Speed & power development",
      "Sport-specific programming",
      "Competition schedule aligned",
    ],
    detailHref: "/services/sports-performance-training/index.html",
    image: sportsPerformance,
  },
  {
    id: "technique",
    badge: "Training",
    title: "PERSONAL",
    titleAccent: "TRAINING",
    description: [
      "Goal-driven training programs designed around your sport, lifestyle, and performance targets. Whether your goal is to hit a new PR, build strength, lose body fat, train for a race, or develop more consistent, sustainable habits — every session is intentional and personalized.",
      "No generic templates. Your program is built from scratch based on your assessment, your goals, and your training history — and it evolves as you progress.",
    ],
    features: [
      "Goal-driven programming",
      "Sport & lifestyle focus",
      "Intentional & personalized",
    ],
    detailHref: "/services/personal-training/index.html",
    image: personalTraining,
  },
  {
    id: "recovery",
    badge: "Prevention",
    title: "INJURY RISK REDUCTION &",
    titleAccent: "MOVEMENT OPTIMIZATION",
    description: [
      "Proactive assessment and corrective programming to address movement deficiencies, imbalances, and compensations before they become injuries. Stay in the game by training smarter.",
      "Whether you're looking to prevent a first-time injury or break a cycle of recurring issues, this program identifies your weak links and builds targeted strategies to address them.",
    ],
    features: [
      "Movement screening",
      "Corrective programming",
      "Proactive injury prevention",
    ],
    detailHref: "/services/injury-risk-reduction-movement-optimization/index.html",
    image: injuryRisk,
  },
  {
    id: "strength",
    badge: "Return-to-Play",
    title: "RETURN-TO-RUN &",
    titleAccent: "RETURN-TO-PLAY",
    description: [
      "Structured progressions designed to safely guide athletes back to full training and competition following injury. You won't be cleared until you're truly ready — and you'll come back more resilient than before.",
      "Every return-to-play program follows objective benchmarks and sport-specific testing to ensure you're not just pain-free, but fully prepared for the demands of your sport.",
    ],
    features: [
      "Structured progressions",
      "Clearance when truly ready",
      "Resilient-focus",
    ],
    detailHref: "/services/return-to-run-return-to-play/index.html",
    image: returnToPlay,
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ServicesHero />
      <ServicesNav />

      {services.map((service, index) => (
        <ServiceDetail
          key={index}
          {...service}
          reversed={index % 2 !== 0}
        />
      ))}

      <CTASection />

      <Footer />
    </div>
  );
};

export default Services;
