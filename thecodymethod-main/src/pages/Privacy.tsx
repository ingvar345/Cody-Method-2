import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="px-5 sm:px-8 md:px-16 pt-32 md:pt-40 pb-16 md:pb-24">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-4 border border-accent/30 rounded-full px-4 py-1.5">
            Legal
          </span>
          <h1 className="font-heading text-foreground text-4xl md:text-5xl uppercase mb-4">
            PRIVACY <span className="text-accent">POLICY</span>
          </h1>
          <p className="text-muted-foreground text-sm mb-10">Last updated: January 2025</p>

          <div className="space-y-8 text-muted-foreground text-sm md:text-base leading-relaxed">
            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">1. Introduction</h2>
              <p>
                The Cody Method ("we," "us," or "our") respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard the information you provide when visiting our website or using our services.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">2. Information We Collect</h2>
              <p>We may collect personal information you provide directly, including:</p>
              <ul className="list-disc pl-6 mt-3 space-y-1">
                <li>Name, email address, and phone number</li>
                <li>Messages or inquiries submitted through our contact form</li>
                <li>Health and training information you choose to share</li>
                <li>Usage data (pages visited, browser type, device information)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">3. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-1">
                <li>Respond to your inquiries and schedule consultations</li>
                <li>Provide and improve our services</li>
                <li>Send updates, scheduling info, or relevant communications</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">4. Sharing of Information</h2>
              <p>
                We do not sell your personal information. We may share information with trusted service providers who assist us in operating our website and delivering services, or when required by law.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">5. Data Security</h2>
              <p>
                We implement reasonable safeguards to protect your information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">6. Your Rights</h2>
              <p>
                You may request access, correction, or deletion of your personal information at any time by contacting us at <a href="mailto:cody@thecodymethod.com" className="text-accent hover:brightness-110">cody@thecodymethod.com</a>.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">7. Updates to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Changes will be posted on this page with a revised "Last updated" date.
              </p>
            </section>

            <section>
              <h2 className="font-heading text-foreground text-xl uppercase mb-3">8. Contact Us</h2>
              <p>
                Questions about this Privacy Policy? Reach out at <a href="mailto:cody@thecodymethod.com" className="text-accent hover:brightness-110">cody@thecodymethod.com</a>.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Privacy;
