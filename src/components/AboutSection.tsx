import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart, Award } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export const AboutSection = () => {
  const { t } = useLanguage();

  // Get user types from translation (array or fallback)
  let userTypes = t('about.whoCanUse.users');
  if (!Array.isArray(userTypes)) {
    userTypes = [
      "Small and large-scale farmers",
      "Agri-businesses and contract farming companies",
      "Village agriculture officers and advisors",
      "FPOs and cooperatives",
      "Government bodies in rural and agriculture sectors",
      "Research institutions and universities"
    ];
  }

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t('about.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Description */}
          <div className="space-y-6 animate-slide-up">
            <h3 className="text-2xl font-bold text-primary">
              {t('about.heading')}
            </h3>
            <p className="text-muted-foreground">
              {t('about.description1')}
            </p>
            <p className="text-muted-foreground">
              {t('about.description2')}
            </p>
            <div className="bg-gradient-primary/10 p-4 rounded-lg border-l-4 border-primary">
              <p className="text-foreground font-medium">
                {t('about.goal')}
              </p>
            </div>
          </div>

          {/* Values Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Card className="hover:shadow-medium transition-shadow duration-300 animate-scale-in">
              <CardContent className="p-6 text-center">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{t('about.mission.title')}</h4>
                <p className="text-sm text-muted-foreground">
                  {t('about.mission.description')}
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-medium transition-shadow duration-300 animate-scale-in">
              <CardContent className="p-6 text-center">
                <div className="bg-accent/20 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{t('about.vision.title')}</h4>
                <p className="text-sm text-muted-foreground">
                  {t('about.vision.description')}
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-medium transition-shadow duration-300 animate-scale-in">
              <CardContent className="p-6 text-center">
                <div className="bg-wheat-gold/20 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{t('about.values.title')}</h4>
                <p className="text-sm text-muted-foreground">
                  {t('about.values.description')}
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-medium transition-shadow duration-300 animate-scale-in">
              <CardContent className="p-6 text-center">
                <div className="bg-sky-blue/20 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{t('about.recognition.title')}</h4>
                <p className="text-sm text-muted-foreground">
                  {t('about.recognition.description')}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Who Can Use Section */}
        <div className="bg-gradient-earth/10 rounded-2xl p-8 animate-fade-in">
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center">
            {t('about.whoCanUse.title')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userTypes.map((user, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground font-medium">{user}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-muted-foreground mt-6 italic">
            {t('about.whoCanUse.footer')}
          </p>
        </div>
      </div>
    </section>
  );
};