import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { BenefitsSection } from "@/components/BenefitsSection";
import PricingSection from "@/components/PricingSection";
import { SurveySection } from "@/components/SurveySection";
import { VisitorsSection } from "@/components/VisitorsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";

const Index = () => {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <HowItWorksSection />
      <BenefitsSection />
      <PricingSection />
      <SurveySection />
      <VisitorsSection />
      {/* Core Team Section */}
      <section id="core-team" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t('coreTeam.title')}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t('coreTeam.subtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
            {Array.isArray(t('coreTeam.members')) ? t('coreTeam.members').map((member, index) => (
              <div key={index} className="flex flex-col items-center bg-background rounded-xl shadow p-6 w-full max-w-xs">
                <img 
                  src={index === 0 ? "/mythili-mam.png" : index === 1 ? "/rajan.png" : "/kavinesh.png"} 
                  alt={member.name} 
                  className="h-32 w-32 rounded-full object-cover mb-4 border-4 border-primary" 
                />
                <div className="text-xl font-semibold text-foreground mb-1">{member.name}</div>
                <div className="text-sm text-muted-foreground mb-1">{member.role}</div>
                <div className="text-sm text-muted-foreground mb-1">{member.position}</div>
                <div className="text-sm text-primary font-semibold">{member.organization}</div>
              </div>
            )) : (
              // Fallback content if translation is not available
              <div className="col-span-3 text-center text-muted-foreground">
                Team information loading...
              </div>
            )}
          </div>
        </div>
      </section>
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
