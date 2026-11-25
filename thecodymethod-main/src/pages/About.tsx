import Navbar from "@/components/Navbar";
import AboutHero from "@/components/AboutHero";
import AboutBusiness from "@/components/AboutBusiness";
import AboutCody from "@/components/AboutCody";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <main className="bg-background min-h-screen">
      <Navbar />
      <AboutHero />
      <AboutBusiness />
      <AboutCody />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
};

export default About;
