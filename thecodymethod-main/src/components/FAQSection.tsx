import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const faqs = [
  {
    question: "WHAT MAKES THE CODY METHOD DIFFERENT FROM TRADITIONAL PT?",
    answer: "The Cody Method goes beyond pain relief — we focus on restoring full performance. Every session integrates rehab, strength training, and sport-specific programming into one seamless approach, so you don't just recover, you come back stronger.",
  },
  {
    question: "DO YOU ACCEPT INSURANCE?",
    answer: "We're a cash-based, out-of-network facility. Most clients pay by credit card, HSA, or FSA. If you'd like to seek partial reimbursement, we're happy to provide a superbill you can submit to your insurance company.",
  },
  {
    question: "WHY CASH-BASED / OUT-OF-NETWORK?",
    answer: "Insurance reimbursement rates continue to decline, pushing many in-network clinics to double- or triple-book therapists in the same hour, limiting one-on-one care. More importantly, insurance companies often dictate how care is delivered—dictating and limiting visit frequency, duration, and sometimes even treatment decisions. By operating out-of-network, we remove those restrictions. Your plan of care is built around your goals, not insurance rules. Every session is one-on-one, allowing for more focused, individualized treatment and a clearer path back to training and performance.",
  },
  {
    question: "HOW LONG ARE SESSIONS AND HOW OFTEN DO I NEED TO COME IN?",
    answer: "Sessions are 45 minutes, one-on-one with your physical therapist every time. Frequency depends on your goals and stage of recovery. We'll build a schedule that fits your life.",
  },
  {
    question: "DO I NEED A REFERRAL TO BOOK A SESSION?",
    answer: "No. In the state of New Jersey, you can work with us for up to 30 days or 10 treatment sessions without a referral or prescription. You can book directly through our site, and we offer a free discovery call first to make sure we're the right fit.",
  },
  {
    question: "WHERE DO SESSIONS TAKE PLACE?",
    answer: "Sessions are conducted at our private training facility in Manalapan, NJ, fully equipped for both rehabilitation and performance training.",
  },
  {
    question: "WHAT SHOULD I EXPECT AT MY FIRST APPOINTMENT?",
    answer: "Every visit is one-on-one with your physical therapist. Your first appointment is a 75-minute initial evaluation — we'll discuss your medical history, screen your movement, run tests and measures, initiate treatment, and map out your rehab plan together. Wear comfortable clothes you can move in.",
  },
  {
    question: "CAN YOU HELP ME IF I'M NOT INJURED?",
    answer: "Absolutely. Many of our clients come to us for performance optimization, injury prevention, and structured training programs — not just rehab. If you want to move better and perform at a higher level, we can help.",
  },
  {
    question: "HOW QUICKLY WILL I SEE RESULTS?",
    answer: "Most clients notice meaningful improvements within 3-4 weeks. However, timelines vary based on the complexity of your condition and your commitment to the program. We track progress with objective benchmarks so you can see your gains clearly.",
  },
];

const FAQItem = ({ faq, index, openIndex, setOpenIndex }: { faq: typeof faqs[0]; index: number; openIndex: number | null; setOpenIndex: (i: number | null) => void }) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <div ref={ref} className={`border-t border-border/40 animate-on-scroll ${isVisible ? "visible" : ""}`} style={{ transitionDelay: `${index * 80}ms` }}>
      <button
        onClick={() => setOpenIndex(openIndex === index ? null : index)}
        className="w-full flex items-center justify-between py-5 md:py-6 text-left group gap-4"
      >
        <span className="text-foreground text-sm md:text-[15px] font-medium tracking-wide pr-2">
          {faq.question}
        </span>
        {openIndex === index ? (
          <Minus className="w-5 h-5 text-muted-foreground flex-shrink-0" />
        ) : (
          <Plus className="w-5 h-5 text-muted-foreground flex-shrink-0" />
        )}
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? "max-h-[600px] pb-6" : "max-h-0"}`}>
        <p className="text-muted-foreground text-sm leading-relaxed pr-4 md:pr-12">
          {faq.answer}
        </p>
      </div>
    </div>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { ref: leftRef, isVisible: leftVisible } = useScrollAnimation();

  return (
    <section className="bg-background px-5 sm:px-6 md:px-16 py-16 md:py-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-10 md:gap-16">
        {/* Left side */}
        <div ref={leftRef} className={`md:w-[35%] flex flex-col gap-5 animate-on-scroll ${leftVisible ? "visible" : ""}`}>
          <div className="inline-flex items-center gap-2 border border-foreground/20 rounded-full px-4 py-1.5 w-fit">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-foreground text-sm tracking-wide">FAQ</span>
          </div>

          <h2 className="font-heading text-foreground text-[40px] sm:text-[52px] md:text-[60px] leading-[1] uppercase">
            FREQUENTLY ASKED QUESTIONS
          </h2>

          <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-sm">
            Everything you need to know before your first session. Still have questions? Reach out directly.
          </p>

          <a href="/contact#contact" className="hidden md:inline-flex btn-glow mt-2 bg-accent text-accent-foreground font-semibold px-6 md:px-7 py-3.5 rounded-full items-center gap-2 text-sm w-fit hover:brightness-110 transition-all">
            Get In Touch
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Right side - Accordion */}
        <div className="md:w-[65%]">
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} openIndex={openIndex} setOpenIndex={setOpenIndex} />
          ))}
          <div className="border-t border-border/40" />

          {/* Mobile CTA below questions */}
          <a href="/contact#contact" className="md:hidden btn-glow mt-8 bg-accent text-accent-foreground font-semibold px-6 py-3.5 rounded-full inline-flex items-center gap-2 text-sm hover:brightness-110 transition-all">
            Get In Touch
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
