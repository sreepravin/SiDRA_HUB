import { Navigation } from "@/components/Navigation";
import { TermsSection } from "@/components/TermsSection";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

const TermsPage = () => {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      {/* Add top padding to account for fixed navigation */}
      <div className="pt-16 flex-grow">
        <TermsSection />
      </div>
      <Footer />
    </div>
  );
};

export default TermsPage;
