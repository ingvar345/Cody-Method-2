import { GoogleIcon, googleProfileUrl } from "./GoogleProfile";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Instagram, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "", website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const { ref: formRef, isVisible: formVisible } = useScrollAnimation();
  const { ref: infoRef, isVisible: infoVisible } = useScrollAnimation();

  const WEBHOOK_URL = "https://hook.us2.make.com/58cw6trtg5t5qxv4wt2skgh0tqavkw1x";

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email";
    if (!form.phone.trim()) errs.phone = "Phone is required";
    if (!form.subject.trim()) errs.subject = "Subject is required";
    if (!form.message.trim()) errs.message = "Message is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Honeypot: silently drop bot submissions
    if (form.website.trim() !== "") {
      setForm({ name: "", email: "", phone: "", subject: "", message: "", website: "" });
      toast({ title: "Message Sent", description: "We'll get back to you shortly!" });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          submitted_at: new Date().toISOString(),
          source: "thecodymethod.com/contact",
        }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      toast({ title: "Message Sent", description: "We'll get back to you shortly!" });
      setForm({ name: "", email: "", phone: "", subject: "", message: "", website: "" });
      setErrors({});
    } catch (err) {
      toast({
        title: "Something went wrong",
        description: "Please try again or email cody@thecodymethod.com.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const update = (field: string, value: React.ReactNode) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <section id="contact" className="py-16 md:py-24 px-5 sm:px-8 md:px-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12 md:gap-20 items-start">
        {/* Form */}
        <div ref={formRef} className={`animate-on-scroll ${formVisible ? "visible" : ""}`}>
          <span className="inline-block text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-4 border border-accent/30 rounded-full px-4 py-1.5">
            Get In Touch
          </span>
          <h2 className="font-heading text-foreground text-3xl md:text-4xl uppercase mb-4">
            CONTACT <span className="text-accent">INFO</span>
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            Tell us a little about yourself and your goals — we'll take it from there.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <Input
                  placeholder="Your Name *"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className="bg-foreground/5 border-foreground/10 text-foreground placeholder:text-muted-foreground h-12"
                />
                {errors.name && <p className="text-destructive text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Your Email *"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="bg-foreground/5 border-foreground/10 text-foreground placeholder:text-muted-foreground h-12"
                />
                {errors.email && <p className="text-destructive text-xs mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <Input
                  placeholder="Phone Number *"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className="bg-foreground/5 border-foreground/10 text-foreground placeholder:text-muted-foreground h-12"
                />
                {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone}</p>}
              </div>
              <div>
                <Input
                  placeholder="Subject *"
                  value={form.subject}
                  onChange={(e) => update("subject", e.target.value)}
                  className="bg-foreground/5 border-foreground/10 text-foreground placeholder:text-muted-foreground h-12"
                />
                {errors.subject && <p className="text-destructive text-xs mt-1">{errors.subject}</p>}
              </div>
            </div>

            {/* Honeypot field - hidden from users, catches bots */}
            <div className="absolute left-[-9999px] w-px h-px overflow-hidden" aria-hidden="true">
              <label>
                Website
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => update("website", e.target.value)}
                />
              </label>
            </div>

            <div>
              <Textarea
                placeholder="Your Message *"
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                className="bg-foreground/5 border-foreground/10 text-foreground placeholder:text-muted-foreground min-h-[160px]"
              />
              {errors.message && <p className="text-destructive text-xs mt-1">{errors.message}</p>}
            </div>

            <Button
              type="submit"
              disabled={submitting}
              className="btn-glow bg-accent text-accent-foreground hover:bg-accent/90 font-semibold tracking-wider uppercase px-8 h-12 w-full md:w-auto"
            >
              {submitting ? "Sending..." : (<>Send Message <Send className="w-4 h-4 ml-2" /></>)}
            </Button>

            <p className="text-muted-foreground text-xs leading-relaxed">
              By submitting this form, you agree to our{" "}
              <a href="/terms" className="text-accent hover:brightness-110 underline-offset-2 hover:underline">Terms of Service</a>{" "}
              and{" "}
              <a href="/privacy" className="text-accent hover:brightness-110 underline-offset-2 hover:underline">Privacy Policy</a>, and consent to be contacted by The Cody Method via email, phone, or text regarding your inquiry.
            </p>
          </form>
        </div>

        {/* Contact Details */}
        <div ref={infoRef} className={`animate-on-scroll lg:pl-12 ${infoVisible ? "visible" : ""}`} style={{ transitionDelay: "150ms" }}>
          <span className="inline-block text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-4 border border-accent/30 rounded-full px-4 py-1.5">
            Let's Connect
          </span>
          <h2 className="font-heading text-foreground text-3xl md:text-4xl uppercase mb-8">
            STAY <span className="text-accent">CONNECTED</span>
          </h2>

          <div className="space-y-6 mb-10">
            <ContactItem icon={<MapPin className="w-5 h-5" />} label="Location" value={<a href={googleProfileUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">Manalapan, NJ</a>} />
            <ContactItem icon={<Phone className="w-5 h-5" />} label="Phone" value="+1 908-415-8551" />
            <ContactItem icon={<Mail className="w-5 h-5" />} label="Email" value="cody@thecodymethod.com" />
          </div>

          {/* Socials */}
          <h3 className="text-foreground font-semibold text-sm uppercase tracking-wider mb-4">Follow Us</h3>
          <div className="flex items-center gap-3">
            {[
              { label: "Instagram", icon: <Instagram className="w-4 h-4" />, href: "https://instagram.com/TheCodyMethod.DPT" },
              { label: "Google Business Profile", icon: <GoogleIcon />, href: googleProfileUrl },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                aria-label={s.label}
                target={s.href !== "#" ? "_blank" : undefined}
                rel={s.href !== "#" ? "noopener noreferrer" : undefined}
                className="w-10 h-10 rounded-full border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/60 transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactItem = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="flex items-start gap-4">
    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
      {icon}
    </div>
    <div>
      <p className="text-foreground font-semibold text-sm">{label}</p>
      <p className="text-muted-foreground text-sm">{value}</p>
    </div>
  </div>
);

export default ContactSection;
