import Navbar from "@/components/Navbar";
import ConditionsHero from "@/components/ConditionsHero";
import ConditionsIntro from "@/components/ConditionsIntro";
import ConditionsGrid from "@/components/ConditionsGrid";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Conditions = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <ConditionsHero />
      <ConditionsIntro />
      <ConditionsGrid />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Conditions;
