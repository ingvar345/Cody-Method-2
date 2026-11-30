import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="px-5 sm:px-8 md:px-16 pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-4 border border-accent/30 rounded-full px-4 py-1.5">
            Legal
          </span>
          <h1 className="font-heading text-foreground text-4xl md:text-5xl uppercase mb-4">
            TERMS OF <span className="text-accent">SERVICE</span>
          </h1>
          <p className="text-muted-foreground text-sm mb-10">Last updated: January 2025</p>

          <div className="space-y-8 text-muted-foreground text-sm md:text-base leading-relaxed">
            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing or using The Cody Method website and services, you agree to be bound by these Terms of Service. If you do not agree, please discontinue use of our site and services.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">2. Services</h2>
              <p>
                The Cody Method provides sports performance, rehabilitation, personal training, and related coaching services. All services are provided based on individual assessments and professional judgment.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">3. Medical Disclaimer</h2>
              <p>
                Information provided on this website is for general informational purposes only and does not constitute medical advice. Always consult a qualified healthcare provider before beginning any exercise, rehabilitation, or training program. The Cody Method is not responsible for injury or harm resulting from use of information provided.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">4. Communications</h2>
              <p>
                By submitting our contact form or otherwise providing your information, you consent to be contacted by The Cody Method via email, phone, or text regarding your inquiry, scheduling, or service updates.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">5. Appointments & Cancellations</h2>
              <p>
                Sessions must be scheduled in advance. Cancellation and rescheduling policies are communicated at the time of booking. Late cancellations or no-shows may be subject to fees.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">6. Intellectual Property</h2>
              <p>
                All content on this website — including text, graphics, logos, and images — is the property of The Cody Method and is protected by applicable intellectual property laws. You may not reproduce or distribute content without prior written consent.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">7. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by law, The Cody Method shall not be liable for any indirect, incidental, or consequential damages arising from your use of our website or services.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">8. Changes to Terms</h2>
              <p>
                We may update these Terms of Service at any time. Continued use of our website after changes constitutes acceptance of the revised terms.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">9. Contact</h2>
              <p>
                Questions about these Terms? Contact us at <a href="mailto:cody@thecodymethod.com" className="text-accent hover:brightness-110">cody@thecodymethod.com</a>.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;
