import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export const TermsSection = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if we're on a separate terms page
  const isTermsPage = location.pathname === '/terms';

  const renderSection = (sectionKey: string) => {
    const section = t(`terms.sections.${sectionKey}`) as { 
      title: string; 
      content?: string[]; 
      subtitle?: string;
      sections?: Record<string, { title: string; content: string[] }>;
    };
    
    if (!section || typeof section !== 'object' || !section.title) {
      return null;
    }

    // Handle privacy section with nested structure
    if (sectionKey === 'privacy' && section.sections) {
      return (
        <Card key={sectionKey} className="mb-6 shadow-sm border">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
              {section.title}
            </CardTitle>
            {section.subtitle && (
              <p className="text-sm text-muted-foreground mt-2">{section.subtitle}</p>
            )}
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-6">
              {Object.keys(section.sections).map((subSectionKey) => {
                const subSection = section.sections![subSectionKey];
                return (
                  <div key={subSectionKey} className="border-l-2 border-primary/20 pl-4">
                    <h4 className="font-medium text-foreground mb-2">{subSection.title}</h4>
                    <div className="space-y-2">
                      {subSection.content.map((item: string, index: number) => (
                        <div key={index} className="flex items-start gap-3">
                          <span className="text-primary font-medium mt-1">•</span>
                          <p className="text-muted-foreground leading-relaxed text-sm">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      );
    }

    // Handle regular sections
    if (!Array.isArray(section.content)) {
      return null;
    }

    return (
      <Card key={sectionKey} className="mb-6 shadow-sm border">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
            {section.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            {section.content.map((item: string, index: number) => (
              <div key={index} className="flex items-start gap-3">
                <span className="text-primary font-medium mt-1">•</span>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <section id="terms" className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button for terms page */}
        {isTermsPage && (
          <div className="mb-8">
            <Button
              variant="outline"
              onClick={() => navigate('/')}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{t('common.backToHome')}</span>
            </Button>
          </div>
        )}
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t('terms.title')}
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            {t('terms.effectiveDate')} {new Date().toLocaleDateString()}
          </p>
          <Separator className="mb-8" />
        </div>

        {/* Introduction */}
        <div className="mb-12">
          <p className="text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
            {t('terms.introduction')}
          </p>
        </div>

        {/* Terms Sections */}
        <div className="space-y-8">
          {renderSection('general')}
          {renderSection('services')}
          {renderSection('internships')}
          {renderSection('usage')}
          {renderSection('payments')}
          {renderSection('liability')}
          {renderSection('governing')}
          {renderSection('privacy')}
        </div>

        {/* Footer Note */}
        <div className="mt-12 p-6 bg-muted/50 rounded-lg">
          <p className="text-sm text-muted-foreground text-center">
            {t('terms.footerNote')}
          </p>
        </div>
      </div>
    </section>
  );
};
